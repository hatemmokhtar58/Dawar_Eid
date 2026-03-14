<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\Cafe;
use App\Models\CafeBrand;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin
        User::create([
            'name'      => 'المشرف العام',
            'username'  => 'admin',
            'password'  => Hash::make('admin@123'),
            'role'      => 'admin',
            'is_active' => true,
        ]);

        // Create Dawar Branches
        $branch1 = Branch::create(['name' => 'فرع العليا',       'city' => 'الرياض', 'lat' => 24.69, 'lng' => 46.68]);
        $branch2 = Branch::create(['name' => 'فرع السليمانية',   'city' => 'الرياض']);
        $branch3 = Branch::create(['name' => 'فرع الملقا',       'city' => 'الرياض', 'lat' => 24.80, 'lng' => 46.60]);

        // Create Cafe Brands
        $nakhba = CafeBrand::create(['name' => 'نخبة كافيه']);
        $ruf    = CafeBrand::create(['name' => 'روف كافيه']);
        $loft   = CafeBrand::create(['name' => 'لوفت كافيه']);

        // Create Cafes (branches of each brand)
        $cafe1 = Cafe::create(['name' => 'نخبة - فرع الروضة', 'cafe_brand_id' => $nakhba->id, 'city' => 'الرياض', 'region' => 'central', 'lat' => 24.73, 'lng' => 46.76]);
        $cafe2 = Cafe::create(['name' => 'نخبة - فرع المروج', 'cafe_brand_id' => $nakhba->id, 'city' => 'الرياض', 'region' => 'central', 'lat' => 24.76, 'lng' => 46.65]);
        $cafe3 = Cafe::create(['name' => 'روف - فرع الملقا',  'cafe_brand_id' => $ruf->id,    'city' => 'الرياض', 'region' => 'central', 'lat' => 24.81, 'lng' => 46.61]);
        $cafe4 = Cafe::create(['name' => 'لوفت - فرع النخيل', 'cafe_brand_id' => $loft->id,   'city' => 'الرياض', 'region' => 'central', 'lat' => 24.74, 'lng' => 46.62]);

        // Distribution: assign cafes to Dawar branches
        $branch1->cafes()->sync([$cafe1->id, $cafe2->id]);
        $branch2->cafes()->sync([$cafe3->id]);
        $branch3->cafes()->sync([$cafe3->id, $cafe4->id]);

        // Create ONE shared Dawar Cashier user (branch selected at runtime in UI)
        User::create([
            'name'      => 'كاشير دوار',
            'username'  => 'dawar',
            'password'  => Hash::make('dawar@123'),
            'role'      => 'dawar',
            'is_active' => true,
        ]);

        // Create Cafe Brand users (ONE per brand — covers all brand branches)
        User::create([
            'name'          => 'كاشير نخبة كافيه',
            'username'      => 'cafe_nakhba',
            'password'      => Hash::make('cafe@123'),
            'role'          => 'cafe',
            'cafe_brand_id' => $nakhba->id,
            'is_active'     => true,
        ]);

        User::create([
            'name'          => 'كاشير روف كافيه',
            'username'      => 'cafe_ruf',
            'password'      => Hash::make('cafe@123'),
            'role'          => 'cafe',
            'cafe_brand_id' => $ruf->id,
            'is_active'     => true,
        ]);

        User::create([
            'name'          => 'كاشير لوفت كافيه',
            'username'      => 'cafe_loft',
            'password'      => Hash::make('cafe@123'),
            'role'          => 'cafe',
            'cafe_brand_id' => $loft->id,
            'is_active'     => true,
        ]);
    }
}
