<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Role;

class RolesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles=[
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Super Admin",
                    "role_id"=>"super_admin"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Admin",
                    "role_id"=>"admin"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Blog Admin",
                    "role_id"=>"blog_admin"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Blogger",
                    "role_id"=>"blogger"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Regular User",
                    "role_id"=>"regular_user"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Shop Admin",
                    "role_id"=>"shop_admin"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Shop Editor",
                    "role_id"=>"shop_editor"
                ],
                [
                    "id"=>(string)Str::uuid(),
                    "name"=>"Promo Admin",
                    "role_id"=>"promo_admin"
                ],
            ];

            foreach($roles as $role){
                Role::create($role);
            };
    }
}
