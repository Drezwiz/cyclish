<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Prediction;
use App\Models\User;

class PredictionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::all();
        foreach ($users as $user) {
           Prediction::create([
            "id"=>(string)Str::uuid(),
            "user_id"=>$user->id,
            "giveaway_id"=>"3904e0f3-f351-45f4-b2d4-7f9264f4fa97",
            "team_1_score"=>rand(0,4),
            "team_2_score"=>rand(0,4),
            "other"=>0
           ]);
        }
    }
}
