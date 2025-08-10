<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Brand;
use Illuminate\Support\Str;

class BrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = [
            [
                "id" => (string)Str::uuid(),
                "name"=>"Nike"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"Adidas"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"Puma"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"Other"
            ]
            ];

            foreach($brands as $brand){
                Brand::create($brand);
            }
    }
}
