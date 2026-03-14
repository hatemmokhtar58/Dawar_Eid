<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('username', $request->username)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'اسم المستخدم أو كلمة المرور غير صحيحة'], 401);
        }

        if (!$user->is_active) {
            return response()->json(['message' => 'الحساب موقوف. تواصل مع المشرف.'], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        $data = [
            'token' => $token,
            'user'  => [
                'id'       => $user->id,
                'name'     => $user->name,
                'username' => $user->username,
                'role'     => $user->role,
            ],
        ];

        // Include branch info for dawar cashier
        if ($user->role === 'dawar' && $user->branch) {
            $data['branch'] = [
                'id'   => $user->branch->id,
                'name' => $user->branch->name,
            ];
        }

        // Include brand + all its cafes for cafe cashier
        if ($user->role === 'cafe' && $user->cafeBrand) {
            $brand = $user->cafeBrand->load('cafes');
            $data['brand'] = [
                'id'    => $brand->id,
                'name'  => $brand->name,
                'cafes' => $brand->cafes->map(fn($c) => [
                    'id'   => $c->id,
                    'name' => $c->name,
                ]),
            ];
        }

        return response()->json($data);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'تم تسجيل الخروج بنجاح']);
    }

    public function me(Request $request)
    {
        $user = $request->user()->load(['branch', 'cafeBrand.cafes']);
        return response()->json(['user' => $user]);
    }

    public function branch(Request $request)
    {
        $branch = $request->user()->branch;
        if (!$branch) {
            return response()->json(['message' => 'لا يوجد فرع مرتبط بهذا الحساب'], 404);
        }
        return response()->json(['branch' => $branch]);
    }

    public function brandInfo(Request $request)
    {
        $brand = $request->user()->cafeBrand?->load('cafes');
        if (!$brand) {
            return response()->json(['message' => 'لا يوجد براند مرتبط بهذا الحساب'], 404);
        }
        return response()->json(['brand' => $brand]);
    }
}
