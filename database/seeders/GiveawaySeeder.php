<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Carbon\Carbon;
use Illuminate\Support\Str;
use App\Models\Team;
use App\Models\Product;
use App\Models\Giveaway;

class GiveawaySeeder extends Seeder
{

    public function run(): void
    {
        
        $giveaways = [
            [
                "start_date"=>Carbon::now()->addHours(12),
                "end_date"=>Carbon::now()->addHours(14),
                "stake_closing_date"=>Carbon::now()->addHours(11),
                "product_1_id"=>Product::inRandomOrder()->first()->id,
                "product_2_id"=>Product::inRandomOrder()->first()->id,
                "team_1_id"=>Team::inRandomOrder()->first()->id,
                "team_2_id"=>Team::inRandomOrder()->first()->id,
                "slug"=>Team::inRandomOrder()->first()->name."-vs-".Team::inRandomOrder()->first()->name."-custom-jerseys-kenya-giveaway"
            ],
            [
                "start_date"=>Carbon::now()->addHours(20),
                "end_date"=>Carbon::now()->addHours(22),
                "stake_closing_date"=>Carbon::now()->addHours(19),
                "product_1_id"=>Product::inRandomOrder()->first()->id,
                "product_2_id"=>Product::inRandomOrder()->first()->id,
                "team_1_id"=>Team::inRandomOrder()->first()->id,
                "team_2_id"=>Team::inRandomOrder()->first()->id,
                "slug"=>Team::inRandomOrder()->first()->name."-vs-".Team::inRandomOrder()->first()->name."-custom-jerseys-kenya-giveaway"
            ],
        ];

        foreach ($giveaways as $giveaway) {
            Giveaway::create($giveaway);
        }
    }
}
