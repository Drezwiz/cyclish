<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\PendingUserVerification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\Crypt;

class NewPasswordController extends Controller
{
    /**
     * Display the password reset view.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('Auth/ResetPassword', [
            'email' => $request->email,
            'token' => $request->route('token'),
        ]);
    }

    /**
     * Handle an incoming new password request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request)
    {
        try {
            //code...
            $email = $request->email;
            $password = $request->password;
            $otp = $request->otp;

             $existing = PendingUserVerification::where("email",$email)->first();
             if($existing){
                $current_time = Carbon::now();
                if($current_time->lessThan($existing->expires_at)){
                    if(Hash::check($otp,$existing->otp)){
                        User::where("email",$email)->first()->update([
                            "password"=>bcrypt($password),
                            "should_reset_password"=>0
                        ]);

                        return response()->json([
                            "status"=>"Success",
                            "message"=>"Password updated successfully. You can now login"
                        ]);
                    }else{
                        return response()->json([
                            "status"=>"Failed",
                            "message"=>"Invalid OTP"
                        ]);
                    }
                }else{
                    return response()->json([
                        "status"=>"Failed",
                        "message"=>"Invalid OTP"
                    ]);
                }
             }else{
                return response()->json([
                    "status"=>"Failed",
                    "message"=>"Invalid OTP"
                ]);       
             }
        } catch (\Throwable $th) {
           dd($th);
            return response()->json([
                "status"=>"Failed",
                "message"=>"An error occured while resetting password"
            ]);
        }
    }
}
