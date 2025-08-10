<?php

namespace App\Console\Commands;

use App\Helpers\GeneralHelper;
use App\Jobs\C2BAlertAdminJob;
use App\Mail\C2BAlertAdmin as MailC2BAlertAdmin;
use App\Models\Payment;
use App\Models\Role;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class C2BAlertAdmin extends Command
{

    protected $signature = 'app:c2-b-alert-admin';


    protected $description = 'After a payment has been made through paybill, admins are alerted on this.';


    public function handle()
    {
        $payments = Payment::where([
            ["alerted_admin", false],
            ["status", 1],
            ["transaction_type", "deposit"],
            ["transaction_channel", "Pay Bill"],
        ])->with("user")->get();

        if ($payments->isEmpty()) {
            return;
        } else {
            foreach ($payments as $payment) {
                $username = $payment->first_name;
                $amount = $payment->amount;
                $phone_number = $payment->phone_number;

                $message = $username . " of phone number " . $phone_number . " has paid KSH. " . $amount . " via Pay Bill for Cyclish.";

                $role_names = ['super_admin', 'admin', 'shop_admin'];
                $roles = Role::whereIn("role_id", $role_names)->pluck('id');
                $admin_emails = User::whereIn('role_id', $roles)->pluck('email')->toArray();

                // C2BAlertAdminJob::dispatch($admin_emails,$message);

                foreach ($admin_emails as $email) {
                    dump($email);
                    dump("---Sending---");
                    $res = Mail::to($email)->send(new MailC2BAlertAdmin($message));
                    // $response = GeneralHelper::send_sms("+254724753175",$message);
                    // dump($response);
                    // dump($res);
                }
                dump("---done---");
                $payment->update(["alerted_admin" => true]);
            }
        }
    }
}
