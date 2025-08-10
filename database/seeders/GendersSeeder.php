<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Gender;
use Illuminate\Support\Str;

class GendersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $genders=[
                    [
                        'id'=>(string) Str::uuid(),
                        'name'=>"Male",
                        'icon'=>
                                '<svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    height="1em"
                                    width="1em"
                                    >
                                    <path d="M14 4 A2 2 0 0 1 12 6 A2 2 0 0 1 10 4 A2 2 0 0 1 14 4 z" />
                                    <path d="M15 7H9a1 1 0 00-1 1v7h2v7h4v-7h2V8a1 1 0 00-1-1z" />
                                </svg>'
                    ],
                    [
                        'id'=>(string) Str::uuid(),
                        'name'=>"Female",
                        'icon'=>
                                '<svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    height="1em"
                                    width="1em"
                                    >
                                    <path d="M12 2a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2m-1.5 20v-6h-3l2.59-7.59C10.34 7.59 11.1 7 12 7c.9 0 1.66.59 1.91 1.41L16.5 16h-3v6h-3z" />
                                </svg>'
                    ],
                    [
                        'id'=>(string) Str::uuid(),
                        'name'=>"Unisex",
                        'icon'=>
                                '<svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    height="1em"
                                    width="1em"
                                    >
                                    <path d="M7.5 2a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2M6 7h3a2 2 0 012 2v5.5H9.5V22h-4v-7.5H4V9a2 2 0 012-2m10.5-5a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2M15 22v-6h-3l2.59-7.59C14.84 7.59 15.6 7 16.5 7c.9 0 1.66.59 1.91 1.41L21 16h-3v6h-3z" />
                                </svg>'
                    ],
                ];

                foreach ($genders as $gender) {
                    $lg=Gender::create($gender);
                }
    }
}
