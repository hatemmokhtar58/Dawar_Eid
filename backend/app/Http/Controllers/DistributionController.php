<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Cafe;
use Illuminate\Http\Request;

class DistributionController extends Controller
{
    /**
     * Get all branches with their assigned cafes for the distribution mapping page.
     */
    public function index()
    {
        $branches = Branch::with(['cafes.brand'])->get()->map(fn($b) => [
            'id'    => $b->id,
            'name'  => $b->name,
            'lat'   => $b->lat,
            'lng'   => $b->lng,
            'cafes' => $b->cafes->map(fn($c) => [
                'id'     => $c->id,
                'name'   => $c->name,
                'brand'  => $c->brand?->name,
                'region' => $c->region,
                'lat'    => $c->lat,
                'lng'    => $c->lng,
            ]),
        ]);

        $cafes = Cafe::with('brand')->where('is_active', true)->get()->map(fn($c) => [
            'id'     => $c->id,
            'name'   => $c->name,
            'brand'  => $c->brand?->name,
            'region' => $c->region,
            'lat'    => $c->lat,
            'lng'    => $c->lng,
        ]);

        return response()->json([
            'branches' => $branches,
            'cafes'    => $cafes,
        ]);
    }

    /**
     * Save the distribution mapping: which cafes are assigned to which branch.
     * Body: { mapping: { branch_id: [cafe_id, ...], ... } }
     */
    public function update(Request $request)
    {
        $request->validate([
            'mapping'   => 'required|array',
            'mapping.*' => 'array',
        ]);

        foreach ($request->mapping as $branchId => $cafeIds) {
            $branch = Branch::find($branchId);
            if ($branch) {
                // Sync (replace) the cafe assignments + reset round_robin_index
                $branch->cafes()->sync($cafeIds);
                $branch->update(['round_robin_index' => 0]);
            }
        }

        return response()->json(['message' => 'تم حفظ توزيع المقاهي بنجاح']);
    }
}
