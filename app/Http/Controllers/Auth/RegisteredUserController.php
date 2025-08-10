<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Mail;
use App\Mail\VerifySignupEmail;
use App\Models\PendingUserVerification;
use Carbon\Carbon;

class RegisteredUserController extends Controller
{

    public function create(): Response
    {
        return Inertia::render('Auth/Signup');
    }
    
    public function store(Request $request)
    {
        try {
            $validatedData = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|string|lowercase|email|max:255|unique:users,email',
                'password' => ['required', Rules\Password::defaults()],
            ]);

            $receivers_email = $validatedData['email'];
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
    
             Mail::to($receivers_email)->send((new VerifySignupEmail($otp)));
            return response()->json([
                "status"=>"Success",
                "message"=>"OTP sent sent to your email. Verify your email to complete the signup process"
            ]);

            
        } catch (ValidationException $e) {
            return response()->json([
                'status' => 'Failed',
                'errors' => $e->errors(),
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status" => "Failed",
                "message" => "An error occurred while signing up",
            ]);
        }
    }

    public function verifyOtp(Request $request){
        try {

            $validatedData = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|string|lowercase|email|max:255|unique:users,email',
                'password' => ['required', Rules\Password::defaults()],
                'otp' => 'required|string|max:255',
            ]);


            $email = $validatedData['email'];
            $otp = $validatedData['otp'];

            $existing = PendingUserVerification::where("email",$email)->first();
             if($existing){
                $current_time = Carbon::now();
                if($current_time->lessThan($existing->expires_at)){
                    if(Hash::check($otp,$existing->otp)){
                        $random_num = random_int(100000,999999);
                        $user = User::create([
                            'first_name' => $validatedData['first_name'],
                            'last_name' => $validatedData['last_name'],
                            'email' => $validatedData['email'],
                            'password' => Hash::make($validatedData['password']),
                            'username' => 'user_'.$random_num
                        ]);

                        Auth::login($user);
                        $request->session()->regenerate();
            
                        return response()->json([
                            "status"=>"Success",
                            "message"=>"User created successfully"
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
                "status" => "Failed",
                "message" => "An error occurred while verifying otp",
            ]);

        }
    }
}
