<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;
use App\Models\Team;
use App\Models\League;

class TeamSeeder extends Seeder
{
    public function run(): void
    {
        $premier_league = League::where("slug","premier-league")->first();
        $premier_league_id = $premier_league->id;

        $laliga = League::where("slug","la-liga")->first();
        $laliga_id = $laliga->id;

        $bundesliga = League::where("slug","bundesliga")->first();
        $bundesliga_id = $bundesliga->id;

        $seriea = League::where("slug","serie-a")->first();
        $seriea_id = $seriea->id;

        $ligue1 = League::where("slug","ligue-1")->first();
        $ligue1_id = $ligue1->id;

        $international = League::where("slug","international")->first();
        $international_id = $international->id;

        $jsonFile = storage_path('app/public/teams.json');
        $jsonData = File::get($jsonFile);
        $teams = json_decode($jsonData, true);

        foreach ($teams as $team) {
            Team::create([
                'id' => (string) Str::uuid(),
                'name' => $team['name'],
                'description' => $team['description'],
                'slug' => $team['slug'],
                'image' => $team['image'],
                'league_id' => $team['league']['$oid'] === "663692a0d1b8cea14804eda6" ? $premier_league_id
                            : ($team['league']['$oid'] === "663692a0d1b8cea14804eda7" ? $laliga_id
                            : ($team['league']['$oid'] === "663692a0d1b8cea14804eda8" ? $bundesliga_id
                            : ($team['league']['$oid'] === "663692a0d1b8cea14804eda9" ? $seriea_id
                            : ($team['league']['$oid'] === "663692a0d1b8cea14804edaa" ? $ligue1_id
                            : $international_id))))
            ]);
        }
     
    }
}
