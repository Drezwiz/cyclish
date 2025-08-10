<?php

namespace App\Helpers;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\VerificationCode;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Product;
use App\Models\Team;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Http;
use AfricasTalking\SDK\AfricasTalking;
use Illuminate\Support\Facades\Log;

class GeneralHelper extends Controller
{

    // public static function send_sms($recipients, $message)
    // {
    //     try {
    //         $username   = "party_finder";
    //         $apiKey     = "atsk_b7bab51c2ee089b425b64f23a045b80227d6c27ab2e2863070e2500415ef1dd65ab96146";

    //         $AT         = new AfricasTalking($username, $apiKey);
    //         $sms        = $AT->sms();

    //         $result = $sms->send([
    //             'to'      => $recipients,
    //             'message' => $message,
    //         ]);

    //         return $result;
    //     } catch (\Throwable $th) {
    //         Log::info($th);
    //         return null;
    //     }
    // }

    public static function getProducts($request)
    {
        try {
            $searchTerm = $request->input("searchTerm");
            $limit = $request->input("limit", 20);
            $page = $request->input("page", 1);
            $team = $request->input("team");
            $league = $request->input("league");
            $featured = $request->input("featured");
            $status = $request->input("status", 1);
            $sale = $request->input("sale");
            $product_type = $request->input("product_type");
            $discounted = $request->input("discounted");
            $material = $request->input("material");
            $color = $request->input("color");
            $sort_by = $request->input("sort_by");

            // Eager load team relationship
            $query = Product::with("product_type")->with('team');

            // Filter by search term (name or description)
            if ($searchTerm) {
                $query->where(function ($q) use ($searchTerm) {
                    $q->where('products.name', 'like', '%' . $searchTerm . '%')
                        ->orWhere('products.description', 'like', '%' . $searchTerm . '%');
                });
            }

            // Filter by team if provided
            if ($team) {
                if (is_array($team)) {
                    $query->whereIn('team_id', $team);
                } else {
                    $query->where('team_id', $team);
                }
            }

            // Filter by product type if provided
            if ($product_type) {
                $query->where('product_type_id', $product_type);
            }

            // Filter by league through the teams relationship
            if ($league) {
                $query->whereHas('team', function ($q) use ($league) {
                    $q->where('league_id', $league);
                });
            }

            // Filter by featured
            if ($featured !== null) {
                $query->where('featured', $featured);
            }

            // Filter by status
            if (!is_null($status)) {
                if (is_array($status)) {
                    $query->whereIn('status', $status);
                } else {
                    $query->where('status', $status);
                }
            }

            // Filter by material if provided
            if ($material) {
                if (is_array($material)) {
                    $query->where(function ($q) use ($material) {
                        foreach ($material as $item) {
                            $q->orWhereJsonContains('materials', $item);
                        }
                    });
                } else {
                    $query->whereJsonContains('materials', $material);
                }
            }

            // Filter by color if provided
            if ($color) {
                if (is_array($color)) {
                    $query->where(function ($q) use ($color) {
                        foreach ($color as $item) {
                            $q->orWhereJsonContains('colors', $item);
                        }
                    });
                } else {
                    $query->whereJsonContains('colors', $color);
                }
            }

            // Filter by sale
            if ($discounted) {
                $query->where('discounted', 1);
            }

            // Apply sorting
            if ($sort_by) {
                switch ($sort_by) {
                    case 'price_asc':
                        $query->orderByRaw('CAST(COALESCE(sale_price, price) AS UNSIGNED) ASC');
                        break;
                    case 'price_desc':
                        $query->orderByRaw('CAST(COALESCE(sale_price, price) AS UNSIGNED) DESC');
                        break;
                    case 'newest':
                        $query->orderBy('created_at', 'desc');
                        break;
                    case 'oldest':
                        $query->orderBy('created_at', 'asc');
                        break;
                    default:
                        $query->orderBy('created_at', 'desc'); // Default fallback
                        break;
                }
            } else {
                $query->orderBy('created_at', 'desc'); // Default when no sort_by provided
            }

            // Execute the query and paginate the results
            $products = $query->select('products.*')->paginate($limit, ['*'], 'page', $page);

            return $products;
        } catch (\Throwable $th) {
            return [];
        }
    }

    public static function getTeams($request)
    {
        try {
            $league_id = $request->input("league");

            $query = Team::query();

            if ($league_id) {
                $query->where('league_id', $league_id);
            }

            $teams = $query->get();

            return $teams;
        } catch (\Throwable $th) {
            return null;
        }
    }

    public static function generate_slug($name, $model)
    {
        $slug = Str::slug($name);
        $originalSlug = $slug;

        $count = 1;

        while ($model::where("slug", $slug)->exists()) {
            $slug = $originalSlug . '-' . $count;
            $count++;
        }

        return $slug;
    }

    public static function generate_mpesa_access_token($base_url, $consumer_key, $consumer_secret)
    {
        try {
            $my_string = $consumer_key . ":" . $consumer_secret;
            $encoded_string = base64_encode($my_string);

            $path = "/oauth/v1/generate?grant_type=client_credentials";
            $headers = [
                "Authorization" => "Basic " . $encoded_string,
            ];

            $url = $base_url . $path;
            $response = Http::withHeaders($headers)->get($url);

            if ($response->successful()) {
                $json_response = $response->json();

                return [
                    "status" => "Success",
                    "message" => "Access token generated successfully",
                    "data" => $json_response
                ];
            }

            // If the response was a client error (4xx)
            if ($response->clientError()) {
                return [
                    "status" => "Failed",
                    "message" => "Client error occurred",
                ];
            }

            // If the response was a server error (5xx)
            if ($response->serverError()) {
                // \Log::error('Server error: ' . $response->json());
                return [
                    "status" => "Failed",
                    "message" => "Server error occurred",
                ];
            }

            // Return generic error if status code is neither success, client, nor server error
            return [
                "status" => "Failed",
                "message" => "Unexpected error occurred",
            ];
        } catch (\Throwable $th) {
            return [
                "status" => "Failed",
                "message" => "An error occurred: " . $th->getMessage(),
            ];
        }
    }

    public static function generate_security_credential($initiatorPassword)
    {
        $cert_path = env("APP_ENV") == "local" ? storage_path('app/mpesa_certificates/SandboxCertificate.cer') : storage_path('app/mpesa_certificates/ProductionCertificate.cer');

        if (!file_exists($cert_path)) {
            throw new \Exception("Certificate file not found at {$cert_path}");
        }

        $publicKey = file_get_contents($cert_path);

        openssl_public_encrypt($initiatorPassword, $encryptedPassword, $publicKey, OPENSSL_PKCS1_PADDING);

        if (!$encryptedPassword) {
            throw new \Exception('Password encryption failed');
        }

        $securityCredential = base64_encode($encryptedPassword);

        return $securityCredential;
    }
}
