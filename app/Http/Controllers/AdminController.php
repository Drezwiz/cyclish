<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

use App\Models\Order;
use App\Models\User;
use App\Models\Product;
use App\Models\Team;
use App\Models\Gender;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Payment;
use App\Models\OrderItem;
use App\Models\BlogCategory;
use App\Models\Blog;
use App\Models\ProductVariation;
use App\Helpers\GeneralHelper;
use App\Models\Giveaway;
use App\Models\PaybillBalance;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class AdminController extends Controller
{
    protected $consumer_key;
    protected $consumer_secret;
    protected $base_url;
    protected $business_short_code;
    protected $passkey;
    protected $callback_url;
    protected $result_url;
    protected $balance_result_url;
    protected $queue_timeout_url;
    protected $initiator_name;
    protected $initiator_password;
    protected $account_reference;
    protected $c2b_confirmation_url;
    protected $c2b_validation_url;
    protected $b2c_transfer_result_url;

    public function __construct()
    {
        $this->consumer_key = env('APP_ENV') === "local" ? env('MPESA_SANDBOX_CONSUMER_KEY') : env('MPESA_LIVE_CONSUMER_KEY');
        $this->consumer_secret = env('APP_ENV') === "local" ? env('MPESA_SANDBOX_CONSUMER_SECRET') : env('MPESA_LIVE_CONSUMER_SECRET');
        $this->base_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_BASE_URL') : env('MPESA_LIVE_BASE_URL');
        $this->business_short_code = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_BUSINESS_SHORT_CODE') : env('MPESA_LIVE_BUSINESS_SHORT_CODE');
        $this->passkey = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_PASSKEY') : env('MPESA_LIVE_PASSKEY');
        $this->callback_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_CALLBACK_URL') : env('MPESA_LIVE_CALLBACK_URL');
        $this->result_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_RESULT_URL') : env('MPESA_LIVE_RESULT_URL');
        $this->balance_result_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_BALANCE_RESULT_URL') : env('MPESA_LIVE_BALANCE_RESULT_URL');
        $this->queue_timeout_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_QUEUE_TIMEOUT_URL') : env('MPESA_LIVE_QUEUE_TIMEOUT_URL');
        $this->initiator_name = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_INITIATOR_NAME') : env('MPESA_LIVE_INITIATOR_NAME');
        $this->initiator_password = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_INITIATOR_PASSWORD') : env('MPESA_LIVE_INITIATOR_PASSWORD');
        $this->account_reference = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_ACCOUNT_REFERENCE') : env('MPESA_LIVE_ACCOUNT_REFERENCE');
        $this->c2b_confirmation_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_C2B_CONFRIMATION_URL') : env('MPESA_LIVE_C2B_CONFRIMATION_URL');
        $this->c2b_validation_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_C2B_VALIDATION_URL') : env('MPESA_LIVE_C2B_VALIDATION_URL');
        $this->b2c_transfer_result_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_B2C_TRANSFER_RESULT_URL') : env('MPESA_LIVE_B2C_TRANSFER_RESULT_URL');
    }


    public function admin(Request $request)
    {
        try {
            // $orders = Order::with("user")->where("status")->orderBy('created_at', 'desc')->get();
            $mondayThisWeek = Carbon::now()->startOfWeek();

            $today = Carbon::now();
            $startDate = $today->copy()->subDays(7);


            // $startOfMonth = Carbon::now()->startOfMonth();
            // $endOfMonth = Carbon::now()->endOfMonth();

            $days = [];
            $dailyTotals = [];

            // for ($date = $startOfMonth; $date->lte($endOfMonth); $date->addDay()) {
            //     $formattedDate = $date->format('l M jS Y'); // Format as "Monday Jan 1st 2025"
            //     $days[] = $formattedDate;

            //     // Get the sum of transactions for this day
            //     $dailyTotal = DB::table('payments')
            //         ->where('status', "1")
            //         ->whereDate('created_at', $date->toDateString())
            //         ->sum('amount');

            //     $dailyTotals[] = $dailyTotal ?: 0;
            // }

            for ($date = $startDate; $date->lte($today); $date->addDay()) {
                $formattedDate = $date->format('l M jS Y'); // Format as "Monday Jan 1st 2025"
                $days[] = $formattedDate;

                // Get the sum of transactions for this day
                $dailyTotal = DB::table('payments')
                    ->where('status', "1")  // Filter by status
                    ->whereDate('created_at', $date->toDateString())  // Filter by date
                    ->sum('amount');  // Sum the transaction amount

                $dailyTotals[] = $dailyTotal ?: 0; // If no data, set it to 0
            }

            $monthlyData = [
                "days" => $days,
                "daily_totals" => $dailyTotals,
            ];

            $users = User::count();
            $products = Product::count();
            $week_income = Payment::whereBetween('created_at', [$mondayThisWeek, $today])->where("status", "1")->where("transaction_type", "deposit")->sum(DB::raw("CAST(amount AS DECIMAL)"));
            $complete_payments_count = Payment::where("status", "1")->where("transaction_type", "deposit")->count();
            $payments = Payment::with(["order", "user"])->orderBy('created_at', 'desc')->take(20)->get();

            return Inertia::render("Admin/Admin", [
                "users" => $users,
                "products" => $products,
                "week_income" => $week_income,
                "payments" => $payments,
                "complete_payments_count" => $complete_payments_count,
                "monthlyData" => $monthlyData
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function orders(Request $request)
    {
        try {
            $orders = Order::with("user")->orderBy('created_at', 'desc')->take(50)->get();
            $total_orders = Order::count();
            $paid_orders = Order::where("status", "1")->count();
            $unpaid_orders = Order::where("status", "0")->count();
            $delivered_orders = Order::where("delivered", "1")->count();
            $undelivered_orders = Order::where("delivered", "0")->count();

            return Inertia::render("Admin/Orders", [
                "orders" => $orders,
                "total_orders" => $total_orders,
                "paid_orders" => $paid_orders,
                "unpaid_orders" => $unpaid_orders,
                "delivered_orders" => $delivered_orders,
                "undelivered_orders" => $undelivered_orders,
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function orderDetails($id)
    {
        $order = Order::where('id', $id)
            ->with([
                'user',
                'shipping_address',
                'shipping_address.pickup_mtaani_agent.location'
            ])->first();
        if ($order) {
            $order_items = OrderItem::where("order_id", $order->id)->with("user")->with("product")->get();
            return Inertia::render('Admin/OrderDetails', [
                'order' => $order,
                'order_items' => $order_items
            ]);
        } else {
            abort(404);
        }
    }

    public function income(Request $request)
    {
        try {
            return Inertia::render("Admin/Income");
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function paybill(Request $request)
    {
        try {
            $access_token_response = GeneralHelper::generate_mpesa_access_token($this->base_url, $this->consumer_key, $this->consumer_secret);
            if ($access_token_response["status"] == "Success") {
                $access_token = $access_token_response['data']['access_token'];
                $security_credential = GeneralHelper::generate_security_credential($this->initiator_password);
                $payload = [
                    "Initiator" => $this->initiator_name,
                    "SecurityCredential" => $security_credential,
                    "CommandID" => "AccountBalance",
                    "PartyA" => $this->business_short_code,
                    "IdentifierType" => "4",
                    "ResultURL" => $this->balance_result_url,
                    "QueueTimeOutURL" => $this->queue_timeout_url,
                    "Remarks" => "Checking balance"
                ];

                $path = '/mpesa/accountbalance/v1/query';
                $endpoint = $this->base_url . $path;

                $response = Http::withToken($access_token)->withHeaders(['Content-Type' => 'application/json'])->post($endpoint, $payload);
                $json_response = $response->json();

                if (isset($json_response["errorCode"])) {
                    return response()->json([
                        "status" => "Failed",
                        "message" => $json_response["errorMessage"],
                    ]);
                } else if (isset($json_response["ResponseCode"]) && $json_response["ResponseCode"] == "0") {
                    $payments = Payment::where("status", 1)->with(["order", "user"])->orderBy('created_at', 'desc')->take(20)->get();
                    $balances = PaybillBalance::latest()->first();

                    return Inertia::render("Admin/Paybill", [
                        "paybill_balance" => $balances->utility_account,
                        "payments" => $payments,
                    ]);
                } else {
                    return response()->json([
                        "status" => "Failed",
                        "message" => "An error occured while checking balance",
                    ]);
                }
            } else {
                return $access_token_response;
            }
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function users(Request $request)
    {
        try {
            $users = User::orderBy('created_at', 'desc')->get();
            return Inertia::render("Admin/Users", [
                "users" => $users,
                "count" => $users->count(),
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function products(Request $request)
    {
        try {
            $request->merge([
                "limit" => 500,
                "status" => [0, 1, 2]
            ]);
            $products = GeneralHelper::getProducts($request);


            return Inertia::render("Admin/Products", [
                "products" => $products
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function productDetails(Request $request, $slug)
    {
        try {
            $product = Product::where("slug", $slug)->with(["team", "category", "sub_category", "sub_sub_category", "product_type"])->first();
            $product_variations = ProductVariation::where("product_id", $product->id)->get();
            $brands = Brand::all();
            $teams = Team::all();
            $genders = Gender::all();
            $categories = Category::with('sub_categories.sub_sub_categories.product_types')->get();
            $access_token = \Session::get("auth_token");

            return Inertia::render("Admin/ProductDetails", [
                "product" => $product,
                "product_variations" => $product_variations,
                "teams" => $teams,
                "brands" => $brands,
                "genders" => $genders,
                "categories" => $categories,
                "access_token" => $access_token,
                'ssr' => false,
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function coupon(Request $request)
    {
        try {
            return Inertia::render("Admin/Coupon");
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function giveaway(Request $request)
    {
        try {
            $giveaways = Giveaway::with(["product_1", "product_2", "team_1", "team_2", "winner"])->orderBy("start_date", "desc")->get();
            $active_count = $giveaways->where("status", 1)->count();
            $inactive_count = $giveaways->where("status", 0)->count();
            // dd($giveaways);
            return Inertia::render("Admin/Giveaway", [
                "giveaways" => [
                    "data" => $giveaways,
                    "count" => $giveaways->count(),
                    "active_count" => $active_count,
                    "inactive_count" => $inactive_count
                ],
                'event' => [
                    'title' => 'Admin Giveaway - Cyclish',
                    'image' => asset('custom-jerseys-og-image.png'),
                    'description' => 'Everyone loves free stuff. Predict football games outcome to stand a chance to win custom sports jerseys'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function create_giveaway(Request $request)
    {
        try {
            $teams = Team::all();

            return Inertia::render("Admin/NewGiveaway", [
                'event' => [
                    'title' => 'Create Giveaway - Cyclish',
                    'image' => asset("custom-jerseys-og-image.png"),
                    'description' => "Create Giveaway"
                ],
                'teams' => $teams
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function create()
    {
        try {
            /**
             * get brands
             */

            $brands = Brand::all();
            $teams = Team::all();
            $genders = Gender::all();
            $categories = Category::with('sub_categories.sub_sub_categories.product_types')->get();
            $access_token = \Session::get("auth_token");

            return Inertia::render("Admin/AddProduct", [
                "teams" => $teams,
                "brands" => $brands,
                "genders" => $genders,
                "categories" => $categories,
                "access_token" => $access_token,
                'ssr' => false,
            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function show_blogs()
    {
        try {
            $blogs = Blog::with(["user", "category"])->where("status", 1)->get();
            return Inertia::render("Admin/Blog", [
                "blogs" => [
                    "data" => $blogs,
                    "total" => Blog::count(),
                ],
            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function show_create_blog()
    {
        try {
            $blog_categories = BlogCategory::all();
            $access_token = \Session::get("auth_token");
            return Inertia::render("Admin/CreateBlog", [
                "blog_categories" => $blog_categories,
                "access_token" => $access_token,
                'ssr' => false,
            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function show_update_blog()
    {
        try {
            $blog_categories = BlogCategory::all();
            return Inertia::render("Admin/UpdateBlog", [
                "blog_categories" => $blog_categories,

            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function show_blog_details($slug)
    {
        try {
            $blog_categories = BlogCategory::all();
            $blog = Blog::where("slug", $slug)->with(["category"])->first();
            $access_token = \Session::get("auth_token");

            return Inertia::render("Admin/BlogDetails", [
                "blog" => $blog,
                "blog_categories" => $blog_categories,
                "access_token" => $access_token,
                'ssr' => false,
            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function create_blog(Request $request)
    {
        try {
            $validator = \Validator::make($request->all(), [
                'title' => 'required|string|max:255',
                'content' => 'required|string',
                'image' => 'required|string',
                'category_id' => 'required|string',
                'user_id' => 'required|string',
                'preview' => 'required|string',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    "status" => "Failed",
                    "message" => "Validation errors",
                    "errors" => $validator->errors()
                ]);
            }

            $data = $validator->validated();
            $slug = GeneralHelper::generate_slug($data['title'], Blog::class);
            $data['slug'] = $slug;

            $wordsPerMinute = 200;
            $wordCount = str_word_count(strip_tags($data["content"]));
            $read_time = ceil($wordCount / $wordsPerMinute);
            $data['read_time'] = $read_time;

            Blog::create($data);

            return response()->json([
                "status" => "Success",
                "message" => "Blog created successfully"
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while creating blog"
            ]);
        }
    }

    public function update_blog(Request $request, $blog_id)
    {
        try {
            $validator = \Validator::make($request->all(), [
                'title' => 'required|string|max:255',
                'content' => 'required|string',
                'image' => 'required|string',
                'category_id' => 'required|string',
                'user_id' => 'required|string',
                'preview' => 'required|string',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    "status" => "Failed",
                    "message" => "Validation errors",
                    "errors" => $validator->errors()
                ]);
            }

            $data = $validator->validated();

            $blog = Blog::findOrFail($blog_id);

            if (isset($data['title']) && $data['title'] !== $blog->title) {
                $data['slug'] = GeneralHelper::generate_slug($data['title'], Blog::class);
            }

            if (isset($data['content'])) {
                $wordsPerMinute = 200;
                $wordCount = str_word_count(strip_tags($data["content"]));
                $data['read_time'] = ceil($wordCount / $wordsPerMinute);
            }

            $blog->update($data);

            return response()->json([
                "status" => "Success",
                "message" => "Blog updated successfully"
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while updating blog"
            ]);
        }
    }

    public function delete_blog(Request $request)
    {
        try {
            $data = $request->all();
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while deleting blog"
            ]);
        }
    }

    public function get_all_blogs(Request $request)
    {
        try {
            $data = $request->all();
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while getting all blog"
            ]);
        }
    }

    public function get_one_blog(Request $request)
    {
        try {
            $data = $request->all();
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while getting one blog"
            ]);
        }
    }
}
