<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Inertia\Inertia;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Team;
use App\Models\Product;
use App\Models\League;
use App\Models\Score;
use App\Models\Save;
use App\Models\PickupMtaaniLocation;
use App\Helpers\GeneralHelper;
use Illuminate\Support\Facades\Auth;
use App\Models\Giveaway;
use App\Models\Prediction;
use App\Models\ProductType;
use App\Models\Blog;
use App\Models\BlogCategory;
use App\Models\ClientDesign;
use Illuminate\Support\Facades\Session;

class PagesController extends Controller
{
    public function home(Request $request)
    {
        try {
            $featured_products = Product::where("featured", 1)->with("product_type")->orderBy("created_at", "desc")->get();
            $teams = Team::all();
            $products = GeneralHelper::getProducts($request);
            $product_types = ProductType::all();
            $blogs = Blog::where("status", 1)->with(["user", "category"])->orderBy("created_at", "desc")->take(6)->get();
            return Inertia::render("Home", [
                "featured_products" => $featured_products,
                "product_types" => $product_types,
                "blogs" => $blogs,
                "products" => $products,
                "teams" => $teams,
                'event' => [
                    'title' => 'Cyclish - Shop custom anime jerseys in Nairobi, Kenya',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Shop at Cyclish for top-quality, personalized football jerseys in Nairobi, Mombasa, Kisumu, Kenya. Buy anime football jerseys at the best jersey shop in Kenya and Africa. Fast delivery. We have cotton custom anime jerseys that will suit your style. The best jersey store in Nairobi, Kenya'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function search_page(Request $request)
    {
        $params = $request->query(); // This gets all URL params as an array

        $products = null;
        if (!isset($params["manual"])) {
            $products = GeneralHelper::getProducts($request);
        }
        return Inertia::render("Search", [
            'params' => array_merge([
                'searchTerm' => '',
                'team' => [],
                'color' => [],
                'material' => [],
                'sort_by' => '',
            ], $params),
            'products' => $products
        ]);
    }

    public function categoryProducts(Request $request, $product_type_slug)
    {
        try {
            $product_type = ProductType::where("slug", $product_type_slug)->first();
            if ($product_type) {
                $request->merge([
                    'product_type' => $product_type->id,
                ]);
                $products = GeneralHelper::getProducts($request);

                return Inertia::render("CategoryProducts", [
                    "product_type" => $product_type,
                    "products" => $products,
                    'event' => [
                        'title' => $product_type->name . ' - Cyclish',
                        'image' => $product_type->image,
                        'description' => $product_type->description
                    ]
                ]);
            }
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function jersey(Request $request, $slug)
    {
        try {
            $product = Product::where("slug", $slug)->with("product_type")->first();

            $limit = 12;
            $team = $product->team_id;
            $product_type = $product->product_type_id;

            $request->merge([
                'limit' => $limit,
                'team' => $team,
                'product_type' => $product_type,
            ]);


            $relatedProducts = GeneralHelper::getProducts($request);
            $image = json_decode($product['images'], true);
            if (!empty($image) && is_array($image)) {
                $firstImage = $image[0]; // Get the first image
            } else {
                $firstImage = null; // Handle case where there are no images
            }

            return Inertia::render("Jersey", [
                "product" => $product,
                "relatedProducts" => $relatedProducts,
                'event' => [
                    'title' => $product->name . ' - Cyclish',
                    'image' => $firstImage,
                    'description' => $product->short_description
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function product(Request $request, $product_type_slug, $product_slug)
    {
        try {
            $product = Product::where("slug", $product_slug)->with("product_type")->first();

            $limit = 12;
            $team = $product->team_id;
            $product_type = $product->product_type_id;
            //  dd($product);

            $request->merge([
                'limit' => $limit,
                'team' => $team,
                'product_type' => $product_type,
            ]);


            $relatedProducts = GeneralHelper::getProducts($request);
            $image = json_decode($product['images'], true);
            if (!empty($image) && is_array($image)) {
                $firstImage = $image[0];
            } else {
                $firstImage = null; // Handle case where there are no images
            }

            return Inertia::render("Product", [
                "product" => $product,
                "relatedProducts" => $relatedProducts,
                'event' => [
                    'title' => $product->name . ' - Cyclish',
                    'image' => $firstImage,
                    'description' => $product->short_description
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function league(Request $request, $slug)
    {
        try {
            $league = League::where("slug", $slug)->first();

            $request->replace([
                'league' => $league->id
            ]);

            $products = GeneralHelper::getProducts($request);
            $teams = GeneralHelper::getTeams($request);

            return Inertia::render("League", [
                "league" => $league,
                "products" => $products,
                "teams" => $teams,
                'event' => [
                    'title' => $league->name . ' - Cyclish',
                    'image' => $league->image,
                    'description' => $league->description
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function sale(Request $request)
    {
        try {

            $request->replace([
                'discounted' => true
            ]);

            $products = GeneralHelper::getProducts($request);

            return Inertia::render("Sale", [
                "products" => $products,
                'event' => [
                    'title' => 'New Season custom jerseys sale || Cyclish Sale',
                    'image' =>  asset('end-of-season-custom-jersey-sale-ad.png'),
                    'description' => 'New Season Custom Jersey Sale. 1st Aug - 30th Aug, Ksh. 999 - Ksh. 1350 on selected products. Get cheap discounted jerseys today.'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function new_jersey_material(Request $request)
    {
        try {

            $request->replace([
                'material' => "Jersey Fabric"
            ]);

            $products = GeneralHelper::getProducts($request);

            return Inertia::render("NewJerseyMaterial", [
                "products" => $products,
                'event' => [
                    'title' => 'New Custom Jersey Material, Heavy Polyester || Cyclish Sale',
                    'image' =>  asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Discover our new heavy polyester jersey material at Cyclish! Durable, breathable, and perfect for custom sports jerseys. Shop now for quality you can trust!'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function Team(Request $request, $slug)
    {
        try {
            $team = Team::where("slug", $slug)->first();

            $request->merge([
                'team' => $team->id
            ]);

            $products = GeneralHelper::getProducts($request);

            return Inertia::render("Team", [
                "products" => $products,
                "team" => $team,
                'event' => [
                    'title' => $team->name . ' - Cyclish',
                    'image' => $team->image,
                    'description' => $team->description
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function cart()
    {
        $locations = PickupMtaaniLocation::with("agents")->orderBy('location_name', 'asc')->get();
        $access_token = Session::get("auth_token");
        return Inertia::render("Cart", [
            "locations" => $locations,
            "access_token" => $access_token,
            'event' => [
                'title' => 'Cart - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'Securely view and update your selections in the shopping cart at Custom Jerseys. Ready to checkout? We ensure a smooth, safe transaction process. Get closer to sporting your custom style!'
            ]
        ]);
    }

    public function deliveryLocation()
    {
        $locations = PickupMtaaniLocation::with("agents")->orderBy('location_name', 'asc')->get();
        return Inertia::render("DeliveryLocations", [
            "locations" => $locations,
            'event' => [
                'title' => 'Delivery Locations - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'Have a look at Cyclish delivery locations all over Kenya powered by Pickup Mtaani. Get your customized football jersey delivered to you from as low as 100 KES'
            ]
        ]);
    }

    public function shippingPolicy()
    {
        return Inertia::render("ShippingPolicy", [
            'event' => [
                'title' => 'Shipping Policy - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'At Custom Jerseys, we currently do not offer traditional doorstep shipping. However, we are committed to getting your custom jerseys to you conveniently!'
            ]
        ]);
    }

    public function returnAndRefundPolicy()
    {
        return Inertia::render("ReturnAndRefundPolicy", [
            'event' => [
                'title' => 'Return and Refund Policy - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'At Custom Jerseys, we take pride in creating high-quality, custom-made football jerseys specifically tailored to your order. Due to the personalized nature of our products, we are unable to offer returns or refunds. '
            ]
        ]);
    }

    public function privacyPolicy()
    {
        return Inertia::render("PrivacyPolicy", [
            'event' => [
                'title' => 'Privacy Policy - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'This Privacy Policy describes how Custom Football Jerseys collects, uses, and discloses your information when you use our website.'
            ]
        ]);
    }

    public function termsAndConditions()
    {
        return Inertia::render("TermsAndConditions", [
            'event' => [
                'title' => 'Terms and Conditions - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'Welcome to Custom Jerseys! These Terms and Conditions  govern your use of our website. By accessing or using the Services, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access or use the Services'
            ]
        ]);
    }

    public function payments()
    {
        return Inertia::render("Payments", [
            'event' => [
                'title' => 'Payments - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'At Custom Jerseys, we make paying for your custom jerseys convenient. We currently accept M-Pesa as our primary payment method.'
            ]
        ]);
    }

    public function cancellations()
    {
        return Inertia::render("Cancellations", [
            'event' => [
                'title' => 'Cancellations - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'At Custom Jerseys, we make paying for your custom jerseys convenient. We currently accept M-Pesa as our primary payment method.'
            ]
        ]);
    }

    public function aboutUs()
    {
        return Inertia::render("AboutUs", [
            'event' => [
                'title' => 'About Us - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'At Custom Jerseys, we are passionate about creating high-quality, custom-made football jerseys that let you showcase your unique style and spirit. We take pride in offering a seamless experience, from design to delivery, ensuring you get exactly what you envision.'
            ]
        ]);
    }

    public function faqs()
    {
        return Inertia::render("Faqs", [
            'event' => [
                'title' => 'FAQs - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'What file formats do you accept for custom logos or designs? Can I see a sample of my jersey before I order? Can I make changes to my order after I place it?'
            ]
        ]);
    }

    public function profile()
    {
        return Inertia::render("Profile/Profile", [
            'event' => [
                'title' => 'Profile - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
            ]
        ]);
    }

    public function orders()
    {
        $user_id = Auth::user()->id;
        $orders = Order::where("user_id", $user_id)->get();
        return Inertia::render("Profile/Orders", [
            "orders" => $orders,
            'event' => [
                'title' => 'Orders - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
            ]
        ]);
    }

    public function order_details($id)
    {
        $user_id = Auth::user()->id;
        $order = Order::where('id', $id)
            ->where('user_id', $user_id)
            ->with([
                'user',
                'shipping_address',
                'shipping_address.pickup_mtaani_agent.location'
            ])->first();
        if ($order) {
            $order_items = OrderItem::where("order_id", $order->id)->with("user")->with("product")->get();
            return Inertia::render('Profile/OrderDetails', [
                'order' => $order,
                'order_items' => $order_items,
                'event' => [
                    'title' => 'Order - Cyclish',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
                ]
            ]);
        } else {
            abort(404);
        }
    }

    public function saved_products()
    {
        $user_id = Auth::user()->id;
        $saves = Save::where("user_id", $user_id)->with("product")->get();
        return Inertia::render("Profile/SavedProducts", [
            "saves" => $saves,
            'event' => [
                'title' => 'Saved Products - Cyclish',
                'image' => asset('new-custom-kenya-jersey-material.png'),
                'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
            ]
        ]);
    }

    public function admin(Request $request)
    {
        try {

            return Inertia::render("Admin/Admin", [
                'event' => [
                    'title' => 'Admin - Cyclish',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function giveaway(Request $request)
    {
        try {
            $giveaways = Giveaway::with(["product_1", "product_2", "team_1", "team_2", "winner"])->get();
            return Inertia::render("Giveaway/Giveaway", [
                "giveaways" => $giveaways,
                'event' => [
                    'title' => 'Giveaway - Cyclish',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Everyone loves free stuff. Predict football games outcome to stand a chance to win custom sports jerseys'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function giveawayDetails(Request $request, $slug)
    {
        try {
            $scores = Score::get();
            $giveaway = Giveaway::where("slug", $slug)->with(["product_1", "product_2", "team_1", "team_2", "winner"])->first();
            $limit = $request->input("limit", 10);
            $page = $request->input("page", 1);
            $access_token = Session::get("auth_token");

            $predictions = Prediction::where("giveaway_id", $giveaway->id)
                ->with("user")
                ->orderBy("created_at", "asc")
                ->paginate($limit, ['*'], 'page', $page);

            return Inertia::render("Giveaway/GiveawayDetails", [
                "giveaway" => $giveaway,
                "scores" => $scores,
                "access_token" => $access_token,
                "predictions" => $predictions,
                'event' => [
                    'title' => $giveaway->team_1_score . ' VS ' . $giveaway->team_2_score . ' Giveaway' . ' - Cyclish',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function giveawayPredictions(Request $request, $slug)
    {
        try {
            $scores = Score::get();
            $giveaway = Giveaway::where("slug", $slug)->with(["product_1", "product_2", "team_1", "team_2", "winner"])->first();
            $limit = $request->input("limit", 10);
            $page = $request->input("page", 1);
            $access_token = Session::get("auth_token");

            $predictions = Prediction::where("giveaway_id", $giveaway->id)
                ->with("user")
                ->orderBy("created_at", "asc")
                ->paginate($limit, ['*'], 'page', $page);

            return Inertia::render("Giveaway/GiveawayPredictions", [
                "giveaway" => $giveaway,
                "scores" => $scores,
                "predictions" => $predictions,
                "access_token" => $access_token,
                'event' => [
                    'title' => $giveaway->team_1_score . ' VS ' . $giveaway->team_2_score . ' Giveaway' . ' - Cyclish',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => 'Shop at Cyclish for top-quality, personalized sports jerseys. Customize your own design for football. Fast delivery across Kenya. Experience unique style and comfort today!'
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function show_blogs()
    {
        try {
            $blogs = Blog::with(["user", "category"])->where("status", 1)->get();
            return Inertia::render("Blog/Blog", [
                "blogs" => [
                    "data" => $blogs,
                    "total" => Blog::count(),
                ],
                'event' => [
                    'title' => 'Blogs - Cyclish',
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => "Get the latest trending new in the worl of fashion, sports, technology and many other topics created by Cyclish. We don't just sell products, we are a community."
                ]
            ]);
        } catch (\Throwable $th) {
            dd($th);
        }
    }

    public function blog_details(Request $request, $slug)
    {
        try {
            $blog_categories = BlogCategory::all();
            $blog = Blog::where("slug", $slug)->with(["category", "user"])->first();

            return Inertia::render("Blog/BlogDetails", [
                "post" => $blog,
                "blog_categories" => $blog_categories,
                'event' => [
                    'title' => $blog->name . ' - Cyclish',
                    'image' => $blog->image,
                    'description' => $blog->preview
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function client_mockups(Request $request, $slug)
    {
        try {
            $designs = ClientDesign::where("client_name_slug", $slug)->first();
            $client_name = "";
            $thumbnail = "";
            $description = "";

            if ($designs) {
                $client_name = $designs->client_name;
                $thumbnail = $designs->thumbnail;
                $description = $designs->description;
            }

            return Inertia::render("ClientMockup", [
                "designs" => $designs,
                'event' => [
                    'title' => $client_name,
                    'image' => $thumbnail,
                    'description' => $description
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function size_assistant(Request $request)
    {
        try {
            return Inertia::render("SizeAssistant", [
                'event' => [
                    'title' => "Size Assistant - Cyclish",
                    'image' => asset('new-custom-kenya-jersey-material.png'),
                    'description' => "This is an AI powered tool to help customers determine their jersey sizes by inputing their height, weight and a reference image that in turn analyzes the data against our predefined dimensions to give a very accurate prediction of your t-shirt size."
                ]
            ]);
        } catch (\Throwable $th) {
            return $th;
        }
    }
}
