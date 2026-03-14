<?php

namespace App\Http\Controllers;

use App\Models\Coupon;
use App\Models\Branch;
use App\Services\BevatelService;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function __construct(protected BevatelService $bevatel) {}

    /**
     * Dawar Cashier: send a coupon to a customer after a sale.
     */
    public function send(Request $request)
    {
        $request->validate([
            'customer_phone' => 'required|string|min:9|max:15',
            'branch_id'      => 'required|integer|exists:branches,id',
        ]);

        $branch = Branch::findOrFail($request->branch_id);

        // Get the next cafe using weighted round-robin (cups-based priority)
        $cafe = $branch->getNextCafe();

        if (!$cafe) {
            return response()->json(['message' => 'لا توجد مقاهي نشطة مرتبطة بهذا الفرع. تواصل مع المشرف.'], 422);
        }

        // Check if customer already has an active coupon
        $existing = Coupon::where('customer_phone', $request->customer_phone)
            ->where('status', 'sent')
            ->where('expires_at', '>', now())
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'هذا العميل لديه كوبون نشط بالفعل',
                'coupon'  => [
                    'cafe'       => $existing->cafe->name,
                    'expires_at' => $existing->expires_at,
                ],
            ], 422);
        }

        // Create the coupon
        $coupon = Coupon::create([
            'customer_phone' => $request->customer_phone,
            'branch_id'      => $branch->id,
            'cafe_id'        => $cafe->id,
            'status'         => 'sent',
            'sent_at'        => now(),
            'expires_at'     => now()->addDays(5),
            'whatsapp_sent'  => false,
        ]);

        // Send WhatsApp message via Bevatel
        $whatsappSent = $this->bevatel->sendCoupon(
            phone:      $request->customer_phone,
            cafeName:   $cafe->name,
            brandName:  $cafe->brand?->name ?? $cafe->name,
            branchName: $branch->name,
        );

        $coupon->update(['whatsapp_sent' => $whatsappSent]);

        return response()->json([
            'message' => 'تم إرسال الكوبون بنجاح',
            'coupon'  => [
                'id'             => $coupon->id,
                'customer_phone' => $coupon->customer_phone,
                'cafe_name'      => $cafe->name,
                'brand_name'     => $cafe->brand?->name,
                'branch_name'    => $branch->name,
                'expires_at'     => $coupon->expires_at,
                'whatsapp_sent'  => $whatsappSent,
            ],
        ]);
    }

    /**
     * Cafe Cashier: check a customer's coupon status.
     * Searches across ALL cafes under the user's brand.
     */
    public function check(Request $request)
    {
        $request->validate([
            'customer_phone' => 'required|string|min:9|max:15',
        ]);

        $user  = $request->user();
        $brand = $user->cafeBrand?->load('cafes');

        if (!$brand) {
            return response()->json(['message' => 'لا يوجد براند مرتبط بحسابك'], 404);
        }

        $cafeIds = $brand->cafes->pluck('id');

        $coupon = Coupon::where('customer_phone', $request->customer_phone)
            ->whereIn('cafe_id', $cafeIds)
            ->latest()
            ->first();

        if (!$coupon) {
            return response()->json(['status' => 'not_found', 'message' => 'لا يوجد كوبون مرتبط بهذا الرقم'], 404);
        }

        if ($coupon->status === 'redeemed') {
            return response()->json([
                'status' => 'used',
                'coupon' => [
                    'cafe'        => $coupon->cafe->name,
                    'dawarBranch' => $coupon->branch->name,
                    'sentAt'      => $coupon->sent_at?->format('Y-m-d H:i'),
                    'usedAt'      => $coupon->redeemed_at?->format('Y-m-d H:i'),
                ],
            ]);
        }

        if ($coupon->isExpired()) {
            return response()->json([
                'status'  => 'expired',
                'message' => 'انتهت صلاحية الكوبون',
                'coupon'  => [
                    'cafe'       => $coupon->cafe->name,
                    'expires_at' => $coupon->expires_at?->format('Y-m-d H:i'),
                ],
            ]);
        }

        return response()->json([
            'status' => 'available',
            'coupon' => [
                'id'          => $coupon->id,
                'cafe'        => $coupon->cafe->name,
                'dawarBranch' => $coupon->branch->name,
                'sentAt'      => $coupon->sent_at?->format('Y-m-d H:i'),
                'expiresAt'   => $coupon->expires_at?->format('Y-m-d H:i'),
            ],
        ]);
    }

    /**
     * Cafe Cashier: redeem a coupon.
     * Works across ALL cafes under the user's brand.
     */
    public function redeem(Request $request)
    {
        $request->validate([
            'customer_phone' => 'required|string|min:9|max:15',
        ]);

        $user  = $request->user();
        $brand = $user->cafeBrand?->load('cafes');

        if (!$brand) {
            return response()->json(['message' => 'لا يوجد براند مرتبط بحسابك'], 404);
        }

        $cafeIds = $brand->cafes->pluck('id');

        $coupon = Coupon::where('customer_phone', $request->customer_phone)
            ->whereIn('cafe_id', $cafeIds)
            ->where('status', 'sent')
            ->latest()
            ->first();

        if (!$coupon) {
            return response()->json(['message' => 'لا يوجد كوبون قابل للاستبدال لهذا الرقم'], 404);
        }

        if ($coupon->isExpired()) {
            $coupon->update(['status' => 'expired']);
            return response()->json(['message' => 'انتهت صلاحية الكوبون'], 422);
        }

        $coupon->update([
            'status'      => 'redeemed',
            'redeemed_at' => now(),
        ]);

        return response()->json([
            'message' => 'تم تأكيد الاستبدال بنجاح',
            'coupon'  => [
                'customer_phone' => $coupon->customer_phone,
                'cafe'           => $coupon->cafe->name,
                'brand'          => $brand->name,
                'redeemed_at'    => $coupon->redeemed_at?->format('Y-m-d H:i'),
            ],
        ]);
    }
}
