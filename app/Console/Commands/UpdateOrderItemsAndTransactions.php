<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;

class UpdateOrderItemsAndTransactions extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:update-order-items-and-transactions';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        /**
         * Get all Orders whose status is 1
         * check if the corresponding order item is 1, if not, update to 1
         * Check existing transaction linked to that and update status
         */

        $orders = Order::where("status",1)->get();
        foreach ($orders as $order) {
            $order_id = $order->id;
            $order_items = OrderItem::where("order_id",$order_id)->update([
                "status"=>1
            ]);

            Payment::where("order_id",$order_id)->update([
                "status"=>1
            ]);

            dump("Updated");
        }

    }
}
