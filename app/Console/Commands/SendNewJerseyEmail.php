<?php

namespace App\Console\Commands;

use App\Jobs\SendNewArrivalEmailJob;
use App\Mail\NewJerseyMaterialMail;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendNewJerseyEmail extends Command
{

    protected $signature = 'app:send-new-jersey-email';
    protected $description = 'Send an email about the new jersey material to all users';


    public function handle()
    {
        $batchSize = 50;

        $users = User::where('sent_email', false)
            ->whereNotNull('email')
            ->select('id', 'email')
            ->limit($batchSize)
            ->get();

        if ($users->isEmpty()) {
            return;
        } else {
            foreach ($users as $user) {
                Log::info($user);
                Mail::to($user->email)->send(new NewJerseyMaterialMail());
                // SendNewArrivalEmailJob::dispatch($user);
                $user->update(['sent_email' => true]);
            }
        }
    }
}
