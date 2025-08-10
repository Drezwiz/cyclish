<?php
namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Str;
use Carbon\Carbon;
class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $jsonFile = storage_path('app/public/users.json');
        $jsonData = File::get($jsonFile);
        $users = json_decode($jsonData, true);
        
        // Fetch the role for the users
        $role = Role::where("role_id", "regular_user")->first();

        foreach ($users as $user) {
            $randomNumber = rand(100000, 999999);

            // Ensure fields like phone_number and google_user_id are strings or null
            $phoneNumber = isset($user["phoneNumber"]) && is_array($user["phoneNumber"]) 
                ? implode(',', $user["phoneNumber"]) 
                : $user["phoneNumber"];

            $googleUserID = isset($user["googleUserID"]) && is_array($user["googleUserID"]) 
                ? implode(',', $user["googleUserID"]) 
                : $user["googleUserID"];

            $user_data = [
                'id' => (string) Str::uuid(),
                'oid' => $user["_id"]['$oid'],
                'first_name' => $user["firstName"],
                'last_name' => $user["lastName"],
                'username' => "user_" . $randomNumber,
                'email' => $user["email"],
                'phone_number' => $phoneNumber ?? null, // Handle null phone numbers
                'role_id' => $role->id,
                'password' => $user["password"], // Assuming it's already hashed in the JSON
                'google_user_id' => $googleUserID ?? null, // Handle null Google User IDs
                'login_method' => $user["loginMethod"],
                'should_reset_password' => 1, // Set to true by default
                'created_at'=>Carbon::parse($user['createdAt']['$date'])
            ];

            // Create the user
            User::create($user_data);
        }
    }
}
