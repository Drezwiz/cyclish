<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    
    public function run(): void
    {
        
        $this->call(BrandSeeder::class);
        $this->call(GendersSeeder::class);
        $this->call(RolesSeeder::class);
        $this->call(CountriesSeeder::class);
        $this->call(LeaguesSeeder::class);
        $this->call(PickupMtaaniSeeder::class);
        $this->call(CategorySeeder::class);
        $this->call(TeamSeeder::class);
        $this->call(ColorSeeder::class);
        $this->call(MaterialSeeder::class);
        $this->call(SizeSeeder::class);
        $this->call(ProductSeeder::class);
        $this->call(UserSeeder::class);
        $this->call(OrderSeeder::class);
        $this->call(OrderItemsSeeder::class);
        $this->call(PaymentSeeder::class);
        $this->call(BlogCategoriesSeeder::class);
        // $this->call(GiveawaySeeder::class);
        // $this->call(ScoreSeeder::class);
        // $this->call(PredictionSeeder::class);
    }
}
