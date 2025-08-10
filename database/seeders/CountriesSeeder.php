<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Country;

class CountriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $countries=[
            [
                "id"=>(string) Str::uuid(),
                "name"=>"England",
                "slug"=>"england",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Spain",
                "slug"=>"spain",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Germany",
                "slug"=>"germany",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Italy",
                "slug"=>"italy",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"France",
                "slug"=>"france",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Argentina",
                "slug"=>"argentina",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Brazil",
                "slug"=>"brazil",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Kenya",
                "slug"=>"kenya",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"Japan",
                "slug"=>"japan",
            ],
            [
                "id"=>(string) Str::uuid(),
                "name"=>"International",
                "slug"=>"international",
            ],
            ];

            foreach ($countries as $country) {
                Country::create($country);
            }
    }
}
