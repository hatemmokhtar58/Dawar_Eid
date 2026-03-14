<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use Illuminate\Http\Request;

class BranchController extends Controller
{
    public function index()
    {
        $branches = Branch::withCount(['cafes', 'coupons'])->get();
        return response()->json(['data' => $branches]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'      => 'required|string|max:255',
            'city'      => 'nullable|string|max:100',
            'address'   => 'nullable|string',
            'lat'       => 'nullable|numeric',
            'lng'       => 'nullable|numeric',
            'is_active' => 'boolean',
        ]);

        $branch = Branch::create($data);
        return response()->json(['message' => 'تم إضافة الفرع بنجاح', 'data' => $branch], 201);
    }

    public function show(Branch $branch)
    {
        return response()->json(['data' => $branch->load('cafes')]);
    }

    public function update(Request $request, Branch $branch)
    {
        $data = $request->validate([
            'name'      => 'sometimes|string|max:255',
            'city'      => 'nullable|string|max:100',
            'address'   => 'nullable|string',
            'lat'       => 'nullable|numeric',
            'lng'       => 'nullable|numeric',
            'is_active' => 'boolean',
        ]);

        $branch->update($data);
        return response()->json(['message' => 'تم تحديث الفرع بنجاح', 'data' => $branch]);
    }

    public function destroy(Branch $branch)
    {
        $branch->delete();
        return response()->json(['message' => 'تم حذف الفرع بنجاح']);
    }
}
