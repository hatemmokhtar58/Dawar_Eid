<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Move cups from cafes → cafe_brands (campaign-level total per brand)
        Schema::table('cafe_brands', function (Blueprint $table) {
            $table->unsignedInteger('cups')->default(0)->after('is_active')
                  ->comment('Total cups allocated for this brand for the whole campaign');
        });

        // Remove from individual cafes (it was moved to brand level)
        if (Schema::hasColumn('cafes', 'cups')) {
            Schema::table('cafes', function (Blueprint $table) {
                $table->dropColumn('cups');
            });
        }
    }

    public function down(): void
    {
        Schema::table('cafe_brands', function (Blueprint $table) {
            $table->dropColumn('cups');
        });
        Schema::table('cafes', function (Blueprint $table) {
            $table->unsignedInteger('cups')->default(0)->after('is_active');
        });
    }
};
