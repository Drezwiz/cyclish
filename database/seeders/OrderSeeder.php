<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\User;
use App\Models\Order;
use Illuminate\Support\Facades\File;
use Carbon\Carbon;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        $jsonFile = storage_path('app/public/orders.json');
        $jsonData = File::get($jsonFile);
        $orders = json_decode($jsonData, true);

        foreach ($orders as $order) {
            $user = User::where("oid",$order["user"]['$oid'])->first();
            $order_data = [
                'id'=>(string)Str::uuid(),
                'oid' =>$order["_id"]['$oid'],
                'user_id' => $user->id,
                'phone_number' => $order["phoneNumber"],
                'reference_number' => $order["referenceNumber"],
                'amount' => $order["amount"],
                'order_items_number' => $order["orderItemsNumber"],
                'status' => $order["status"]==0?"0":"1",
                'delivered' => $order["delivered"]==0?"0":"1",
                'receipted' => $order["receipted"]==0?"0":"1",
                'created_at'=>Carbon::parse($order['createdAt']['$date'])
            ];

            Order::create($order_data);
        };
    }
}
