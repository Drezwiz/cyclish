<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Schedule::command('orders:send-receipt')->everyMinute();
Schedule::command('app:c2-b-alert-admin')->everyMinute();
