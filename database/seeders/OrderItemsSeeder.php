<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\User;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Support\Facades\File;
use Carbon\Carbon;

class OrderItemsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $jsonFile = storage_path('app/public/order-items.json');
        $jsonData = File::get($jsonFile);
        $orderItems = json_decode($jsonData, true);

        foreach ($orderItems as $order) {
            $user = User::where("oid",$order["user"]['$oid'])->first();
            $od = Order::where("oid",$order["order"]['$oid'])->first();
            $product = Product::where("oid",$order["product"]['$oid'])->first();


            $order_item_data = [
                'id'=>(string)Str::uuid(),
                'user_id' => $user->id,
                'order_id' => $od->id,
                'product_id' => $product->id,
                'amount' => $order["amount"],
                'quantity' => $order["quantity"],
                'status' => $order["status"]==0?"0":"1",
                'delivered' => $order["delivered"]==0?"0":"1",
                'color' => $order["color"],
                'size' => $order["size"],
                'created_at'=>Carbon::parse($order['createdAt']['$date'])
            ];

            OrderItem::create($order_item_data);
        };
    }
}
