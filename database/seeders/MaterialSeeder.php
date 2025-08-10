<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Material;

class MaterialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $materials = [
            [
                "id" => (string)Str::uuid(),
                "name" => "Cotton"
            ],
            [
                "id" => (string)Str::uuid(),
                "name" => "Jersey Fabric"
            ],
            [
                "id" => (string)Str::uuid(),
                "name" => "Rice Net"
            ]
        ];

        foreach ($materials as $material) {
            Material::create($material);
        }
    }
}
