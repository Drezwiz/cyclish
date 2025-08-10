<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Score;
use Illuminate\Support\Str;

class ScoreSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $scores = [
            [
                "team_1_score"=>0,
                "team_2_score"=>0,
            ],
            [
                "team_1_score"=>0,
                "team_2_score"=>1,
            ],
            [
                "team_1_score"=>0,
                "team_2_score"=>2,
            ],
            [
                "team_1_score"=>0,
                "team_2_score"=>3,
            ],
            [
                "team_1_score"=>0,
                "team_2_score"=>4,
            ],
            [
                "team_1_score"=>1,
                "team_2_score"=>0,
            ],
            [
                "team_1_score"=>1,
                "team_2_score"=>1,
            ],
            [
                "team_1_score"=>1,
                "team_2_score"=>2,
            ],
            [
                "team_1_score"=>1,
                "team_2_score"=>3,
            ],
            [
                "team_1_score"=>1,
                "team_2_score"=>4,
            ],
            [
                "team_1_score"=>2,
                "team_2_score"=>0,
            ],
            [
                "team_1_score"=>2,
                "team_2_score"=>1,
            ],
            [
                "team_1_score"=>2,
                "team_2_score"=>2,
            ],
            [
                "team_1_score"=>2,
                "team_2_score"=>3,
            ],
            [
                "team_1_score"=>2,
                "team_2_score"=>4,
            ],
            [
                "team_1_score"=>3,
                "team_2_score"=>0,
            ],
            [
                "team_1_score"=>3,
                "team_2_score"=>1,
            ],
            [
                "team_1_score"=>3,
                "team_2_score"=>2,
            ],
            [
                "team_1_score"=>3,
                "team_2_score"=>3,
            ],
            [
                "team_1_score"=>3,
                "team_2_score"=>4,
            ],
            [
                "team_1_score"=>4,
                "team_2_score"=>0,
            ],
            [
                "team_1_score"=>4,
                "team_2_score"=>1,
            ],
            [
                "team_1_score"=>4,
                "team_2_score"=>2,
            ],
            [
                "team_1_score"=>4,
                "team_2_score"=>3,
            ],
            [
                "team_1_score"=>4,
                "team_2_score"=>4,
            ],
            [
                "other"=>true,
            ],
        ];

        foreach ($scores as $index => $score) {
            Score::create($score);
        };
    }
}
