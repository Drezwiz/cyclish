<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth;
use App\Models\Role;
use Inertia\Inertia;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next)
    {
        if (Auth::check()) {
            $user = Auth::user();
            $role = Role::where('id', $user->role_id)->first();
            
            if (in_array($role->role_id, ['admin', 'super_admin', 'shop_admin', 'shop_editor'])) {
                return $next($request);
            }else{
                return Inertia::render("Errors/Forbidden");
            }
        }else{
            return Inertia::render("Errors/Forbidden");
        }
    }
}
