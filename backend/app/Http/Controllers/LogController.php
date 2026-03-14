<?php

namespace App\Http\Controllers;

use App\Models\Coupon;
use Illuminate\Http\Request;

class LogController extends Controller
{
    public function index(Request $request)
    {
        $query = Coupon::with(['branch', 'cafe'])
            ->when($request->status, fn($q, $s) => $q->where('status', $s))
            ->when($request->search, fn($q, $s) => $q->where(function ($q) use ($s) {
                $q->where('customer_phone', 'like', "%$s%")
                    ->orWhereHas('cafe', fn($q) => $q->where('name', 'like', "%$s%"))
                    ->orWhereHas('branch', fn($q) => $q->where('name', 'like', "%$s%"));
            }))
            ->latest()
            ->paginate(50);

        return response()->json([
            'data' => $query->map(fn($c) => [
                'phone'        => $c->customer_phone,
                'cafe'         => $c->cafe?->name,
                'dawarBranch'  => $c->branch?->name,
                'sentAt'       => $c->sent_at?->format('Y-m-d H:i'),
                'redeemedAt'   => $c->redeemed_at?->format('Y-m-d H:i'),
                'status'       => $c->status,
            ]),
            'total'       => $query->total(),
            'currentPage' => $query->currentPage(),
            'lastPage'    => $query->lastPage(),
        ]);
    }

    public function search(Request $request)
    {
        $phone = $request->query('phone');

        if (!$phone) {
            return response()->json(['message' => 'رقم الجوال مطلوب'], 422);
        }

        $coupons = Coupon::with(['branch', 'cafe'])
            ->where('customer_phone', $phone)
            ->latest()
            ->get()
            ->map(fn($c) => [
                'id'           => $c->id,
                'cafe'         => $c->cafe?->name,
                'dawarBranch'  => $c->branch?->name,
                'sentAt'       => $c->sent_at?->format('Y-m-d H:i'),
                'redeemedAt'   => $c->redeemed_at?->format('Y-m-d H:i'),
                'expiresAt'    => $c->expires_at?->format('Y-m-d H:i'),
                'status'       => $c->status,
            ]);

        return response()->json(['data' => $coupons]);
    }
}
