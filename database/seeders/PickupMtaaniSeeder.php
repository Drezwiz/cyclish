<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use App\Models\PickupMtaaniLocation;
use App\Models\PickupMtaaniAgent;
use Illuminate\Support\Str;

class PickupMtaaniSeeder extends Seeder
{
    public function run(): void
    {
        $jsonFile = storage_path('app/public/new-pickup-mtaani-agents.json');
        $jsonData = File::get($jsonFile);
        $locations = json_decode($jsonData, true);

        foreach ($locations as $location) {
            $locationRecord = PickupMtaaniLocation::create([
                'id' => (string)Str::uuid(),
                'location_name' => $location['locationName'],
            ]);

            foreach ($location['agents'] as $agent) {
                if (!empty($agent)) {
                    PickupMtaaniAgent::create([
                        'id' => (string)Str::uuid(),
                        'pickup_mtaani_location_id' => $locationRecord->id,
                        'agent_name'  => $agent,
                    ]);
                }
            }
        }
    }
}
