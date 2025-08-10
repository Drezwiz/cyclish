<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AllowedIPs
{
    protected $whitelistedIps = [
        '196.201.214.200',
        '196.201.214.206',
        '196.201.213.114',
        '196.201.214.207',
        '196.201.214.208',
        '196.201.213.44',
        '196.201.212.127',
        '196.201.212.138',
        '196.201.212.129',
        '196.201.212.136',
        '196.201.212.74',
        '196.201.212.69',
    ];

    protected $allowedHost = ['cyclish.co.ke', 'localhost'];

    public function handle(Request $request, Closure $next): Response
    {
        $clientIp = $request->ip();
        $host = $request->getHost();

        if (in_array($clientIp, $this->whitelistedIps) || in_array($host, $this->allowedHost)) {
            return $next($request);
        }

        return response()->json(['message' => 'Unauthorized'], 403);
    }
}
