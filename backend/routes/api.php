<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BranchController;
use App\Http\Controllers\CafeController;
use App\Http\Controllers\CafeBrandController;
use App\Http\Controllers\DistributionController;
use App\Http\Controllers\CouponController;
use App\Http\Controllers\LogController;
use App\Http\Controllers\DashboardController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // ---- Admin Routes ----
    Route::middleware('role:admin')->group(function () {

        // Dashboard stats
        Route::get('/dashboard', [DashboardController::class, 'index']);

        // Dawar Branches management
        Route::apiResource('branches', BranchController::class);

        // Cafe Brands management
        Route::apiResource('cafe-brands', CafeBrandController::class);

        // Cafe Branches management
        Route::apiResource('cafes', CafeController::class);

        // Distribution: assign cafes to dawar branches
        Route::get('/distribution', [DistributionController::class, 'index']);
        Route::post('/distribution', [DistributionController::class, 'update']);

        // Admin Logs (all coupons)
        Route::get('/logs', [LogController::class, 'index']);
        Route::get('/logs/search', [LogController::class, 'search']);
    });

    // ---- Dawar Cashier Routes ----
    Route::middleware('role:dawar')->group(function () {
        Route::get('/dawar/branches', [BranchController::class, 'index']);
        Route::get('/dawar/branch', [AuthController::class, 'branch']);
        Route::post('/dawar/send-coupon', [CouponController::class, 'send']);
    });

    // ---- Cafe Cashier Routes ----
    Route::middleware('role:cafe')->group(function () {
        Route::get('/cafe/brand', [AuthController::class, 'brandInfo']);
        Route::post('/cafe/check-coupon', [CouponController::class, 'check']);
        Route::post('/cafe/redeem-coupon', [CouponController::class, 'redeem']);
    });
});
