<?php

namespace App\Http\Controllers;

use App\Models\Cafe;
use Illuminate\Http\Request;

class CafeController extends Controller
{
    public function index()
    {
        $cafes = Cafe::with('brand')
            ->withCount(['coupons', 'coupons as redeemed_count' => fn($q) => $q->where('status', 'redeemed')])
            ->get();

        return response()->json(['data' => $cafes]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'          => 'required|string|max:255',
            'cafe_brand_id' => 'required|exists:cafe_brands,id',
            'city'          => 'nullable|string|max:100',
            'region'        => 'nullable|string|max:100',
            'address'       => 'nullable|string',
            'lat'           => 'nullable|numeric',
            'lng'           => 'nullable|numeric',
            'is_active'     => 'boolean',
            'cups'          => 'integer|min:0',
        ]);

        $cafe = Cafe::create($data);
        return response()->json(['message' => 'تم إضافة الكافيه بنجاح', 'data' => $cafe->load('brand')], 201);
    }

    public function show(Cafe $cafe)
    {
        return response()->json(['data' => $cafe->load(['brand', 'branches'])]);
    }

    public function update(Request $request, Cafe $cafe)
    {
        $data = $request->validate([
            'name'          => 'sometimes|string|max:255',
            'cafe_brand_id' => 'sometimes|exists:cafe_brands,id',
            'city'          => 'nullable|string|max:100',
            'region'        => 'nullable|string|max:100',
            'address'       => 'nullable|string',
            'lat'           => 'nullable|numeric',
            'lng'           => 'nullable|numeric',
            'is_active'     => 'boolean',
            'cups'          => 'integer|min:0',
        ]);

        $cafe->update($data);
        return response()->json(['message' => 'تم التحديث بنجاح', 'data' => $cafe->load('brand')]);
    }

    public function destroy(Cafe $cafe)
    {
        $cafe->delete();
        return response()->json(['message' => 'تم حذف الكافيه بنجاح']);
    }
}
