<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Branch extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'city',
        'address',
        'lat',
        'lng',
        'is_active',
        'round_robin_index', // Current index for round-robin distribution
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'lat' => 'float',
        'lng' => 'float',
        'round_robin_index' => 'integer',
    ];

    // Many-to-many relation with Cafes
    public function cafes()
    {
        return $this->belongsToMany(Cafe::class, 'branch_cafe')->withTimestamps();
    }

    // Coupons sent from this branch
    public function coupons()
    {
        return $this->hasMany(Coupon::class);
    }

    // Users (Dawar cashiers) tied to this branch
    public function users()
    {
        return $this->hasMany(User::class);
    }

    /**
     * Alternating distribution:
     *  - ODD  turns → top brand (highest cups) cafe, cycled through its locations
     *  - EVEN turns → next brand from the remaining (excluding top), cycled
     *
     * Falls back to simple round-robin if no brand has cups defined.
     *
     * Example with brands نخبة(500) روف(250) لوفت(100):
     *   Turn 1 → نخبة فرع١
     *   Turn 2 → روف فرع١
     *   Turn 3 → نخبة فرع٢
     *   Turn 4 → لوفت فرع١
     *   Turn 5 → نخبة فرع١ (restart inner cycle)
     *   Turn 6 → روف فرع٢ ...
     */
    public function getNextCafe(): ?Cafe
    {
        $cafes = $this->cafes()->with('brand')->where('is_active', true)->get();

        if ($cafes->isEmpty()) {
            return null;
        }

        // Sort brands by cups desc
        $allCups = $cafes->sum(fn($c) => $c->brand?->cups ?? 0);

        // Fallback: simple round-robin when no cups defined
        if ($allCups === 0) {
            $index = $this->round_robin_index % $cafes->count();
            $cafe  = $cafes[$index];
            $this->increment('round_robin_index');
            return $cafe;
        }

        // Group cafes by brand, sorted by brand cups desc
        $byBrand = $cafes
            ->groupBy(fn($c) => $c->cafe_brand_id)
            ->sortByDesc(fn($group) => $group->first()->brand?->cups ?? 0)
            ->values();

        $topGroup      = $byBrand->first();          // Highest cups brand cafes
        $otherBrands   = $byBrand->slice(1)->values(); // Remaining brands

        $idx = $this->round_robin_index;
        $this->increment('round_robin_index');

        // Even turns (0,2,4,...) → top brand, cycling through its cafes
        if ($idx % 2 === 0 || $otherBrands->isEmpty()) {
            $innerIdx = (int) floor($idx / 2) % $topGroup->count();
            return $topGroup[$innerIdx];
        }

        // Odd turns (1,3,5,...) → cycle through other brands one at a time
        $otherTurn   = (int) floor($idx / 2);                         // which "other" turn
        $brandIdx    = $otherTurn % $otherBrands->count();             // which brand
        $brandGroup  = $otherBrands[$brandIdx];
        $cafeIdx     = (int) floor($otherTurn / $otherBrands->count()) % $brandGroup->count();

        return $brandGroup[$cafeIdx];
    }

    private function gcd(int $a, int $b): int
    {
        while ($b !== 0) { [$a, $b] = [$b, $a % $b]; }
        return $a;
    }

}
