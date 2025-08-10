<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\View;
use App\Mail\SendReceiptMail;
use App\Mail\SendSale;

class SendReceipt extends Command
{

    protected $signature = 'orders:send-receipt';
    protected $description = 'Send completed payment receipt';


    public function handle()
    {

        $orders = Order::where('receipted', "0")
            ->where('status', "1")
            ->where('delivered', "0")
            ->with(['user','shipping_address','shipping_address.pickup_mtaani_agent.location'])
            ->get();

        if ($orders->isEmpty()) {
            return;
        }

        foreach ($orders as $order) {
            try {
                // Fetch order items
                $order_items = OrderItem::where('order_id', $order->id)
                    ->with('product')
                    ->get();

                //-------Alert Customer------------------------------
              
                Mail::to($order->user->email)->send(new SendReceiptMail($order,$order_items));

                //-------Alert Admins------------------------------
                $role_names = ['super_admin', 'admin', 'shop_admin'];
                $roles = Role::whereIn("role_id",$role_names)->pluck('id');
                $admin_emails = User::whereIn('role_id', $roles)->pluck('email')->toArray();
                if (!empty($admin_emails)) {
                    \Log::info($admin_emails);
                    Mail::to($admin_emails)->send(new SendSale($order, $order_items));
                }

                // Mark the order as receipted
                $order->update(['receipted' => 1]);
                Log::info("Order {$order->id} updated successfully");

            } catch (\Exception $e) {
                Log::error("Error processing order {$order->id}: " . $e->getMessage());
            }
        }
    }
}
