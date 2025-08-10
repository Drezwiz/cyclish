<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\User;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Support\Facades\File;
use Carbon\Carbon;

class PaymentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $jsonFile = storage_path('app/public/payments.json');
        $jsonData = File::get($jsonFile);
        $payments = json_decode($jsonData, true);

        foreach ($payments as $payment) {
            $user = User::where("oid",$payment["user"]['$oid'])->first();
            $od = Order::where("oid",$payment["order"]['$oid'])->first();

            $data = [
                'id'=>(string)Str::uuid(),
                'user_id' => $user->id,
                'order_id' => $od->id,
                'phone_number' => $payment["phoneNumber"],
                'reference_number' => $payment["referenceNumber"],
                'amount' => $payment["amount"],
                'status' => $payment["status"]==0?"0":"1",
                'created_at'=>Carbon::parse($payment['createdAt']['$date'])
            ];

            Payment::create($data);
        }
    }
}
