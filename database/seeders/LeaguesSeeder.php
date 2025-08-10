<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Country;
use App\Models\League;
use Illuminate\Support\Str;

class LeaguesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $england_id=Country::where("slug","england")->first();
        $spain_id=Country::where("slug","spain")->first();
        $germany_id=Country::where("slug","germany")->first();
        $italy_id=Country::where("slug","italy")->first();
        $france_id=Country::where("slug","france")->first();
        $brazil_id=Country::where("slug","brazil")->first();
        $argentian_id=Country::where("slug","argentian")->first();
        $japan_id=Country::where("slug","japan")->first();
        $kenya_id=Country::where("slug","kenya")->first();
        $international=Country::where("slug","international")->first();

        $leagues=[
            [
                "id"=>(string)Str::uuid(),
                "name"=>"Premier League",
                "slug"=>"premier-league",
                "country_id"=>$england_id->id
            ],
            [
                "id"=>(string)Str::uuid(),
                "name"=>"La Liga",
                "slug"=>"la-liga",
                "country_id"=>$spain_id->id
            ],
            [
                "id"=>(string)Str::uuid(),
                "name"=>"Bundesliga",
                "slug"=>"bundesliga",
                "country_id"=>$germany_id->id
            ],
            [
                "id"=>(string)Str::uuid(),
                "name"=>"Serie A",
                "slug"=>"serie-a",
                "country_id"=>$italy_id->id
            ],
            [
                "id"=>(string)Str::uuid(),
                "name"=>"Ligue 1",
                "slug"=>"ligue-1",
                "country_id"=>$france_id->id
            ],
            [
                "id"=>(string)Str::uuid(),
                "name"=>"International",
                "slug"=>"international",
                "country_id"=>$international->id
            ],
        ];

        foreach($leagues as $league){
            League::create($league);
        }
    }
}
