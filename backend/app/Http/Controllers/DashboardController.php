<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Cafe;
use App\Models\Coupon;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $totalSent     = Coupon::count();
        $totalRedeemed = Coupon::where('status', 'redeemed')->count();
        $totalPending  = Coupon::where('status', 'sent')->count();
        $totalBranches = Branch::where('is_active', true)->count();
        $totalCafes    = Cafe::where('is_active', true)->count();

        $recentLogs = Coupon::with(['branch', 'cafe'])
            ->latest()
            ->take(10)
            ->get()
            ->map(fn($c) => [
                'phone'       => $c->customer_phone,
                'cafe'        => $c->cafe?->name,
                'branch'      => $c->branch?->name,
                'status'      => $c->status,
                'sent_at'     => $c->sent_at?->format('Y-m-d H:i'),
                'redeemed_at' => $c->redeemed_at?->format('Y-m-d H:i'),
            ]);

        return response()->json([
            'stats' => [
                'total_sent' => $totalSent,
                'total_redeemed' => $totalRedeemed,
                'total_pending' => $totalPending,
                'total_branches' => $totalBranches,
                'total_cafes' => $totalCafes,
                'redemption_rate' => $totalSent > 0 ? round(($totalRedeemed / $totalSent) * 100) : 0,
            ],
            'recent_logs' => $recentLogs,
        ]);
    }
}
