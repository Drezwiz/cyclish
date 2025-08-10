<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Color;
class ColorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $colors = [
            [
                "id" => (string)Str::uuid(),
                "name"=>"Black"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"White"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"Cream"
            ]
            ];

            foreach($colors as $color){
                Color::create($color);
            }
    }
}
