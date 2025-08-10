<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PagesController;
use App\Http\Controllers\AdminController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Middleware\AdminMiddleware;
use App\Mail\NewJerseyMaterialMail;

Route::get('/', [PagesController::class, 'home'])->name('home');
Route::get('/products/{product_type_slug}', [PagesController::class, 'categoryProducts'])->name('categoryProducts');
Route::get("jersey/{slug}", [PagesController::class, 'jersey'])->name('jersey');
Route::get("products/{product_type_slug}/{product_slug}", [PagesController::class, 'product']);
Route::get("league/{slug}", [PagesController::class, 'league'])->name('league');
Route::get("team/{slug}", [PagesController::class, 'team'])->name('team');
Route::get("cart", [PagesController::class, 'cart'])->name('cart');
Route::get("delivery-location", [PagesController::class, 'deliveryLocation'])->name('deliveryLocation');
Route::get("shipping-policy", [PagesController::class, 'shippingPolicy'])->name('shippingPolicy');
Route::get("return-and-refund-policy", [PagesController::class, 'returnAndRefundPolicy'])->name('returnAndRefundPolicy');
Route::get("privacy-policy", [PagesController::class, 'privacyPolicy'])->name('privacyPolicy');
Route::get("terms-and-conditions", [PagesController::class, 'termsAndConditions'])->name('termsAndConditions');
Route::get("payments", [PagesController::class, 'payments'])->name('payments');
Route::get("cancellations", [PagesController::class, 'cancellations'])->name('cancellations');
Route::get("about-us", [PagesController::class, 'aboutUs'])->name('aboutUs');
Route::get("faqs", [PagesController::class, 'faqs'])->name('faqs');
Route::get("giveaway", [PagesController::class, 'giveaway'])->name('giveaway');
Route::get("giveaway/{slug}", [PagesController::class, 'giveawayDetails'])->name('giveawayDetails');
Route::get("giveaway/{slug}/predictions", [PagesController::class, 'giveawayPredictions'])->name('giveawayPredictions');
Route::get('/sale/end-of-season-custom-jersey-sale', [PagesController::class, 'sale']);
Route::get('/sale/new-season-custom-jersey-sale', [PagesController::class, 'sale']);
Route::get('/new-jersey-material', [PagesController::class, 'new_jersey_material']);

Route::get('/client-mockups/{slug}', [PagesController::class, 'client_mockups']);
Route::get('/t-shirt-size-assistant', [PagesController::class, 'size_assistant']);
Route::get('/search', [PagesController::class, 'search_page'])->name("search-page");


Route::get('/blog', [PagesController::class, 'show_blogs']);
Route::get("/blog/post/{slug}", [PagesController::class, 'blog_details'])->name('blog_details');
Route::get('/preview-email', function () {
    return new NewJerseyMaterialMail();
});

Route::middleware(['auth:sanctum'])->group(function () {
    Route::prefix("profile")->group(function () {
        Route::get('/', [PagesController::class, 'profile'])->name('profile');
        Route::get('/orders', [PagesController::class, 'orders'])->name('orders');
        Route::get('/orders/{id}', [PagesController::class, 'order_details'])->name('order_details');
        Route::get('/saved-products', [PagesController::class, 'saved_products'])->name('saved_products');
    });

    Route::middleware([AdminMiddleware::class])->prefix("admin")->group(function () {
        Route::get('/', [AdminController::class, 'admin'])->name("admin");
        Route::get('/orders', [AdminController::class, 'orders']);
        Route::get('/order/{id}', [AdminController::class, 'orderDetails']);
        Route::get('/income', [AdminController::class, 'income']);
        Route::get('/paybill', [AdminController::class, 'paybill']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::get('/coupon', [AdminController::class, 'coupon']);
        Route::get('/giveaway', [AdminController::class, 'giveaway']);
        Route::get('/giveaway/create', [AdminController::class, 'create_giveaway']);

        Route::get('/products', [AdminController::class, 'products']);

        Route::get('/product/{slug}', [AdminController::class, 'productDetails']);
        Route::get('/products/create', [AdminController::class, 'create']);

        Route::get('/blog', [AdminController::class, 'show_blogs']);
        Route::get('/blog/post/{slug}', [AdminController::class, 'show_blog_details']);
        Route::get('/blog/create', [AdminController::class, 'show_create_blog']);
        Route::get('/blog/update', [AdminController::class, 'show_update_blog']);
    });
});



require __DIR__ . '/auth.php';
