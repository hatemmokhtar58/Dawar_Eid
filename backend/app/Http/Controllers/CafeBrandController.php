<?php

namespace App\Http\Controllers;

use App\Models\CafeBrand;
use Illuminate\Http\Request;

class CafeBrandController extends Controller
{
    public function index()
    {
        $brands = CafeBrand::withCount('cafes')->get();
        return response()->json(['data' => $brands]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'      => 'required|string|max:255',
            'logo'      => 'nullable|string',
            'is_active' => 'boolean',
            'cups'      => 'integer|min:0',
        ]);

        $brand = CafeBrand::create($data);
        return response()->json(['message' => 'تم إضافة العلامة التجارية بنجاح', 'data' => $brand], 201);
    }

    public function show(CafeBrand $cafeBrand)
    {
        return response()->json(['data' => $cafeBrand->load('cafes')]);
    }

    public function update(Request $request, CafeBrand $cafeBrand)
    {
        $data = $request->validate([
            'name'      => 'sometimes|string|max:255',
            'logo'      => 'nullable|string',
            'is_active' => 'boolean',
            'cups'      => 'integer|min:0',
        ]);

        $cafeBrand->update($data);
        return response()->json(['message' => 'تم التحديث بنجاح', 'data' => $cafeBrand]);
    }

    public function destroy(CafeBrand $cafeBrand)
    {
        $cafeBrand->delete();
        return response()->json(['message' => 'تم الحذف بنجاح']);
    }
}
