<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Session;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        Session::flush();
        $request->authenticate();

        $request->session()->regenerate();
        $token = $request->user()->createToken("auth_token")->plainTextToken;
        Session::put('auth_token', $token);

        $user = $request->user();
        $role_names = ['super_admin', 'admin', 'shop_admin'];
        $role_ids = Role::whereIn("role_id",$role_names)->pluck("id")->toArray();

        if (in_array($user->role_id, $role_ids)) {
            return redirect()->route('admin')->with([
                'status' => 'Success',
                'message' => 'Login successful, welcome to the admin dashboard',
                'access_token' => $token
            ]);
        } else {
            return redirect()->route('home')->with([
                'status' => 'Success',
                'message' => 'Login successful',
                'access_token' => $token
            ]);
        }
    }

    public function googleLogin(Request $request){
        Session::flush();

        $given_name = $request->given_name;
        $family_name = $request->family_name;
        $picture = $request->picture;
        $email = $request->email;
        $id = $request->id;

        $user = User::where("email",$email)->first();
        if($user){
            if ($user->login_method == "google") {
                Auth::login($user);
                $request->session()->regenerate();
                $token = $user->createToken("auth_token")->plainTextToken;
                Session::put('auth_token', $token);

                return response()->json([
                    "status"=>"Success",
                    "message"=>"Login successfull",
                    'access_token' => $token
                ]);
               
            }else{
                return response()->json([
                    "status"=>"Failed",
                    "message"=>"Please login with your email and password"
                ]);
            }
        }else{
            $random_num = random_int(100000,999999);
            $hashed_google_id = Hash::make($id);
            $role = Role::where("role_id", "regular_user")->first();
            $user = User::create([
                "first_name"=>$given_name,
                "last_name"=>$family_name,
                "email"=>$email,
                "profile_picture"=>$picture,
                "username"=>'user_'.$random_num,
                "google_user_id"=>$hashed_google_id,
                "login_method"=>"google",
                "password"=>$hashed_google_id,
                "role_id"=>$role->id
            ]);

            Auth::login($user);
            $request->session()->regenerate();
            $token = $user->createToken("auth_token")->plainTextToken;
            Session::put('auth_token', $token);
            return response()->json([
                "status"=>"Success",
                "message"=>"Login successfull",
                'access_token' => $token
            ]);
        }
    }
    
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
