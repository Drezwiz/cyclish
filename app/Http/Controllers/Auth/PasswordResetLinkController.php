<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Mail;
use App\Mail\PasswordReset;
use App\Models\User;
use App\Models\PendingUserVerification;
use Carbon\Carbon;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Hash;

class PasswordResetLinkController extends Controller
{
    /**
     * Display the password reset link request view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/ForgotPassword', [
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming password reset link request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request)
    {
        try {
            $request->validate([
                'email' => 'required|email',
            ]);

            
            $receivers_email = $request->email;
            $user = User::where("email",$receivers_email)->first();
            if($user){
                $existing = PendingUserVerification::where("email",$receivers_email)->first();
                if($existing){
                    $existing->delete();
                }

                $otp = random_int(100000,999999);
                PendingUserVerification::create([
                    "otp"=> Hash::make($otp),
                    "email"=>$receivers_email,
                    "expires_at"=>Carbon::now()->addMinutes(10)
                ]);

                $response = Mail::to($receivers_email)->send((new PasswordReset($otp)));
                return response()->json([
                    "status"=>"Success",
                    "message"=>"OTP sent successfully"
                ]);
            }else{
                return response()->json([
                    "status"=>"Failed",
                    "message"=>"User with the given email doesn't exist"
                ]);
            }

        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status"=>"Failed",
                "message"=>"An error occured while sending otp"
            ]);
        }

    }
}

