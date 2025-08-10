<?php

namespace App\Jobs;

use App\Mail\C2BAlertAdmin;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class C2BAlertAdminJob implements ShouldQueue
{
    use Queueable;

    public $admin_emails;
    public $message;

    public function __construct($admin_emails,$message)
    {
        $this->admin_emails = $admin_emails;
        $this->message = $message;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        foreach ($this->admin_emails as $email) {
            $response = Mail::to($email)->send(new C2BAlertAdmin($email, $this->message));
            Log::info($response);
        }
    }
}
