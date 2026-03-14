<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cafe extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'cafe_brand_id',
        'city',
        'region',
        'address',
        'lat',
        'lng',
        'is_active',
        'cups',       // max cups per day
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'lat' => 'float',
        'lng' => 'float',
        'cups' => 'integer',
    ];

    // The brand this cafe belongs to
    public function brand()
    {
        return $this->belongsTo(CafeBrand::class, 'cafe_brand_id');
    }

    // Dawar branches this cafe is assigned to
    public function branches()
    {
        return $this->belongsToMany(Branch::class, 'branch_cafe')->withTimestamps();
    }

    // Coupons assigned to this cafe
    public function coupons()
    {
        return $this->hasMany(Coupon::class);
    }

    // User (cashier) linked to this cafe
    public function users()
    {
        return $this->hasMany(User::class);
    }

    // Stats helpers
    public function sentCouponsCount(): int
    {
        return $this->coupons()->count();
    }

    public function redeemedCouponsCount(): int
    {
        return $this->coupons()->where('status', 'redeemed')->count();
    }

    public function pendingCouponsCount(): int
    {
        return $this->coupons()->where('status', 'sent')->count();
    }
}
