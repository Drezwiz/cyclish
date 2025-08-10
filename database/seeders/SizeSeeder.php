<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Size;
class SizeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $sizes = [
            [
                "id" => (string)Str::uuid(),
                "name"=>"S"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"M"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"L"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"XL"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"XXL"
            ],
            [
                "id" => (string)Str::uuid(),
                "name"=>"XXXL"
            ],
            ];

            foreach($sizes as $size){
                Size::create($size);
            }
    }
}
