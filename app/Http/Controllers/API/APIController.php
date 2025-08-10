<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Save;
use App\Models\Giveaway;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Prediction;
use App\Models\ErrorLog;
use App\Helpers\GeneralHelper;
use App\Models\Payment;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class APIController extends Controller
{
    public function getUser()
    {
        dd(Auth::user());
    }

    public function getAllProducts(Request $request)
    {
        try {
            $products = GeneralHelper::getProducts($request);

            return response()->json([
                "status" => "Success",
                "message" => "Products retrieved successfully",
                "data" => $products
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while getting products",
                "error" => $th->getMessage()
            ]);
        }
    }

    public function save(Request $request)
    {
        try {
            $user_id = $request->user_id;
            $product_id = $request->product_id;

            // Find the product
            $product = Product::where('id', $product_id)->first();

            // Check if the save record already exists
            $existingSave = Save::where('user_id', $user_id)
                ->where('product_id', $product_id)
                ->first();

            if ($existingSave) {
                // If it exists, delete the record (unsave the product)
                $existingSave->delete();

                // Remove the user_id from the saved_by array
                $saved_by = json_decode($product->saved_by, true);
                $saved_by = array_diff($saved_by, [$user_id]);
                $product->saved_by = json_encode(array_values($saved_by));
                $product->save();

                $message = "Product removed from saved items";
            } else {
                // If it doesn't exist, create a new save record (save the product)
                Save::create([
                    'user_id' => $user_id,
                    'product_id' => $product_id
                ]);

                // Add the user_id to the saved_by array
                $saved_by = json_decode($product->saved_by, true);
                $saved_by[] = $user_id;
                $product->saved_by = json_encode(array_values($saved_by));
                $product->save();

                $message = "Product saved successfully";
            }

            return response()->json([
                'status' => 'Success',
                'message' => $message,
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occurred while saving the product',
            ]);
        }
    }

    public function getSaved(Request $request, $user_id)
    {
        try {
            $products = Save::where(["user_id" => $user_id])->with("product")->get();

            return response()->json([
                "status" => "Success",
                "message" => "Products retrieved successfully",
                "data" => $products
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while getting products",
            ]);
        }
    }

    public function updateOrder(Request $request)
    {
        try {
            $order_id = $request->input('order_id');

            $order = Order::find($order_id);

            if (!$order) {
                return response()->json([
                    'status' => 'Failed',
                    'message' => 'Order not found',
                ]);
            }

            $order->update($request->only([
                'status',
                'delivered'
            ]));

            //update order item
            OrderItem::where("order_id",$order_id)->update([
                "status"=>$request->status,
                "delivered"=>$request->delivered
            ]);

            Payment::where("order_id",$order_id)->update([
                "status"=>$request->status,
            ]);

            $updatedOrder = Order::with('user')->find($order_id);
            

            return response()->json([
                'status' => 'Success',
                'message' => 'Order updated successfully',
                'data' => $updatedOrder,
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occurred while updating the order',
            ]);
        }
    }

    public function update(Request $request)
    {
        try {
            $product_id = $request->input('product_id');

            $product = Product::find($product_id);

            if (!$product) {
                return response()->json([
                    'status' => 'Failed',
                    'message' => 'Product not found',
                ]);
            }

            $product->update($request->only([
                'name',
                'description',
                'price',
                'status',
                'featured',
                'sale',
                'discounted',
                'sale_price',
                'team_id',
                'category_id',
                'sub_category_id',
                'sub_sub_category_id',
                'product_type_id',
                'slug',
                'brand_id',
                'discounted',
                'sale_price',
                'sale_start_date',
                'sale_end_date',
                'images',
                'sale_percentage',
                'sizes',
                'colors',
                'materials',
                'gender_id',
                'count_in_stock',
                'show_count',
                'short_description'
            ]));

            $updatedProduct = Product::with('team')->find($product_id);

            return response()->json([
                'status' => 'Success',
                'message' => 'Product updated successfully',
                'data' => $updatedProduct,
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occurred while updating the product',
            ]);
        }
    }

    public function placePrediction(Request $request)
    {
        try {
            $user_id = $request->user_id;
            $giveaway_id = $request->giveaway_id;
            $giveaway_id = $request->giveaway_id;
            $team_1_score = $request->team_1_score;
            $team_2_score = $request->team_2_score;
            $other = $request->other;

            $limit = $request->input("limit", 10);
            $page = $request->input("page", 1);

            $existing = Prediction::where("giveaway_id", $giveaway_id)->where("user_id", $user_id)->first();
            if (!$existing) {
                Prediction::create([
                    "user_id" => $user_id,
                    "giveaway_id" => $giveaway_id,
                    "team_1_score" => $team_1_score,
                    "team_2_score" => $team_2_score,
                    "other" => $other
                ]);

                $predictions = Prediction::where("giveaway_id", $giveaway_id)->with("user")->orderBy("created_at", "asc")->paginate($limit, ['*'], 'page', $page);
                return response()->json([
                    'status' => 'Success',
                    'message' => 'Prediction placed successfully',
                    "data" => $predictions
                ]);
            } else {
                return response()->json([
                    'status' => 'Failed',
                    'message' => 'You already placed your prediction',
                ]);
            }
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occurred while placing prediction',
            ]);
        }
    }

    public function createProduct(Request $request)
    {
        try {
            $name = $request->name;
            $price = $request->price;
            $slug = GeneralHelper::generate_slug($name, Product::class);
            $description = $request->description;
            $short_description = $request->short_description;
            $category_id = $request->category_id;
            $sub_category_id = $request->sub_category_id;
            $sub_sub_category_id = $request->sub_sub_category_id;
            $product_type_id = $request->product_type_id;
            $gender_id = $request->gender_id;
            $team_id = $request->team_id;
            $count_in_stock = $request->count_in_stock;
            $brand_id = $request->brand_id;

            $images = json_encode($request->images);
            $colors = json_encode($request->colors);
            $sizes = json_encode($request->sizes);
            $materials = json_encode($request->materials);

            Product::create([
                "id" => (string)Str::uuid(),
                'name' => $name,
                "price" => $price,
                "slug" => $slug,
                "description" => $description,
                "short_description" => $short_description,
                "category_id" => $category_id,
                "sub_category_id" => $sub_category_id,
                "sub_sub_category_id" => $sub_sub_category_id,
                "product_type_id" => $product_type_id,
                "gender_id" => $gender_id,
                "team_id" => $team_id,
                "count_in_stock" => $count_in_stock,
                "images" => $images,
                "colors" => $colors,
                "sizes" => $sizes,
                "materials" => $materials,
                "brand_id" => $brand_id,
            ]);

            return response()->json([
                'status' => 'Success',
                'message' => 'Product created successfully',
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occurred while creating product',
            ]);
        }
    }

    public function getPredictions(Request $request)
    {
        try {
            $team_1_score = $request->input("team_1_score");
            $team_2_score = $request->input("team_2_score");
            $other = $request->input("other");
            $limit = $request->input("limit", 10);
            $page = $request->input("page", 1);

            $query = Prediction::with("user");

            if (isset($team_1_score) && isset($team_2_score)) {
                $query = $query->where([
                    ['team_1_score', $team_1_score],
                    ['team_2_score', $team_2_score]
                ]);
            }

            if ($other) {
                $query = $query->where("other", true);
            }

            $predictions = $query->orderBy("created_at", "asc")->paginate($limit, ['*'], 'page', $page);
            return response()->json([
                'status' => 'Success',
                'message' => 'Prediction retrieved successfully',
                "data" => $predictions
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occured while filtering predictions',
            ]);
        }
    }

    public function create_giveaway(Request $request)
    {
        try {
            $start_date = Carbon::parse($request->start_date);
            $end_date = Carbon::parse($request->start_date)->addHours(2);
            $stake_closing_date = Carbon::parse($request->start_date);
            $product_1_id = $request->product_1_id;
            $product_2_id = $request->product_2_id;
            $team_1_id = $request->team_1_id;
            $team_2_id = $request->team_2_id;
            $slug = strtolower($request->team_1_name) . "-vs-" . strtolower($request->team_2_name) . "custom-jerseys-kenya-giveaway";

            $giveaway = [
                "start_date" => $start_date,
                "end_date" => $end_date,
                "product_1_id" => $product_1_id,
                "product_2_id" => $product_2_id,
                "team_1_id" => $team_1_id,
                "team_2_id" => $team_2_id,
                "slug" => $slug,
                "stake_closing_date" => $stake_closing_date
            ];
            Giveaway::create($giveaway);

            return response()->json([
                'status' => 'Success',
                'message' => 'Giveaway created successfully',
            ]);
        } catch (\Throwable $th) {
            // dd($th);
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occured while creating giveaway',
            ]);
        }
    }

    public function error_log(Request $request)
    {
        try {

            ErrorLog::create([
                "id" => (string)Str::uuid(),
                "short_message" => $request->short_message,
                "user_id" => $request->user_id
            ]);
            return response()->json([
                'status' => 'Success',
                'message' => 'Error logged successfully',
            ]);
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occured while logging error',
            ]);
        }
    }

    public function filter_transactions(Request $request)
    {
        try {
            // Get the input values
            $start_date = $request->input("start_date");
            $end_date = $request->input("end_date");
            $transaction_type = $request->input("transaction_type");
            $payment_mode = $request->input("payment_mode");
            $status = $request->input("status");
            $limit = $request->input("limit", 20);
            $page = $request->input("page", 1);
            $searchTerm = $request->input("searchTerm");

            // Parse start and end dates using Carbon
            $start_date = Carbon::parse($start_date)->startOfDay();
            $end_date = Carbon::parse($end_date)->endOfDay();

            // Debug: Check if the dates are correct
            // dd($start_date, $end_date);

            // Build the query
            $query = Payment::query();

            if ($start_date && $end_date) {
                $query->whereBetween('created_at', [$start_date, $end_date]);
            }

            if ($transaction_type) {
                $query->where("transaction_type", $transaction_type);
            }

            if ($payment_mode) {
                $query->where("transaction_channel", $payment_mode);
            }

            if ($status) {
                $query->where("status", $status);
            }

            // Paginate the results
            $transactions = $query->orderBy("created_at", "desc")->paginate($limit, ['*'], 'page', $page);

            // Calculate total transactions using SUM
            $total_transactions = $query->sum('amount'); // Directly summing the 'amount' column

            // Initialize days and totals
            $days = [];
            $daily_totals = [];

            // Loop through the date range and fetch daily totals
            for ($date = $start_date; $date->lte($end_date); $date->addDay()) {
                // Format as a human-readable date (e.g., "Monday Jan 1st 2025")
                $formattedDate = $date->format('l M jS Y');
                $days[] = $formattedDate;

                // Debug: Check the current date value being used
                // dd($date->toDateString());

                // Get the sum of transactions for this day
                $dailyTotal = Payment::where('status', "1")  // Filter by status
                    ->whereDate('created_at', $date->toDateString())  // Filter by date (Y-m-d format)
                    ->sum('amount');  // Sum the transaction amount

                // If no data found, set total to 0
                $daily_totals[] = $dailyTotal ?: 0;
            }

            // Graph data for daily totals
            $graph_data = [
                "days" => $days,
                "daily_totals" => $daily_totals,
            ];

            // Return the response
            return response()->json([
                'status' => 'Success',
                'message' => 'Transactions retrieved successfully',
                'data' => [
                    'transactions' => $transactions,
                    'total_transactions' => $total_transactions,
                    'graph_data' => $graph_data
                ]
            ]);
        } catch (\Throwable $th) {
            // Handle any errors
            dd($th); // Debug: Check the error
            return response()->json([
                'status' => 'Failed',
                'message' => 'An error occurred while processing the request',
            ]);
        }
    }

    public function get_cart(Request $request){
        try {
            /**
             * Get the products from db
             * Get their prices
             */
            $cart_items = $request->all();
            $cart = [];
            $total_quantity = 0;
            $total = 0;
            foreach ($cart_items as $cart_item) {
                $db_data = Product::where("id",$cart_item["product"]["id"])->first();
                $item_quantity = $cart_item["quantity"];
                $item_price = $db_data->price;
                $item_sale_price = $db_data->sale_price;
                $final_price = $item_sale_price !== null && $item_sale_price>0? $item_sale_price : $item_price;
                $printing_price = 0;
                if($cart_item["jersey_name"]){
                    $printing_price = 350;
                }
                $item_total = $item_quantity * $final_price + $printing_price;
                $new_cart_item = [
                    "color"=>$cart_item["color"],
                    "id"=>$cart_item["id"],
                    "product"=>[
                        "id"=>$db_data->id,
                        "colors"=>$db_data->colors,
                        "count_in_stock"=>$db_data->count_in_stock,
                        "description"=>$db_data->description,
                        "discounted"=>$db_data->discounted,
                        "featured"=>$db_data->featured,
                        "images"=>$db_data->images,
                        "materials"=>$db_data->materials,
                        "name"=>$db_data->name,
                        "price"=>$db_data->price,
                        "sale_price"=>$db_data->sale_price,
                        "short_description"=>$db_data->short_description,
                        "sizes"=>$db_data->sizes,
                        "slug"=>$db_data->slug,
                    ],
                    "quantity"=>$item_quantity,
                    "size"=>$cart_item["size"],
                    "total"=>$item_total,
                    "jersey_name"=>$cart_item["jersey_name"],
                    "jersey_number"=>$cart_item["jersey_number"]
                ];
                $cart[]=$new_cart_item;
                $total_quantity = $total_quantity + $item_quantity;
                $total = $total + $item_total;
            }
            return response()->json([
                "status"=>"Success",
                "message"=>"Cart retrieved successfully",
                "data"=> [
                    "cart"=>$cart,
                    "total"=>$total,
                    "quantity"=>$total_quantity
                ]
                
            ]);
        } catch (\Throwable $th) {
            //throw $th;
            dd($th);
        }
    }
}
