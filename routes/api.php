<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\APIController;
use App\Http\Controllers\API\BlogController;
use App\Http\Controllers\API\PaymentController;
use App\Http\Controllers\API\FunctionsController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Middleware\AdminMiddleware;

Route::middleware(['web', "admin"])->group(function () {
    Route::put('/product', [APIController::class, 'update']);
    Route::post('/product/create', [APIController::class, 'createProduct']);
    Route::put('/order', [APIController::class, 'updateOrder']);
    Route::post('/admin/giveaway/create', [APIController::class, 'create_giveaway']);
    Route::post('/update-team-images', [FunctionsController::class, 'updateTeamImages']);
});

Route::prefix("product")->group(function () {
    Route::get("/", [APIController::class, "getAllProducts"])->name("getAllProducts");
    Route::post('save', [APIController::class, 'save']);
    Route::get('get-saved/{user_id}', [APIController::class, 'getSaved']);
});

Route::prefix("blog")->group(function () {
    Route::post("/create", [AdminController::class, "create_blog"]);
    Route::put("/update/{blog_id}", [AdminController::class, "update_blog"]);
    Route::put("/delete", [AdminController::class, "delete_blog"]);
    Route::get("/get", [AdminController::class, "get_all_blogs"]);
    Route::get("/get/{slug}", [AdminController::class, "get_one_blog"]);
    Route::post("/increment-view", [BlogController::class, "incrementViewCount"]);
});

Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/get-user', [APIController::class, "get-user"]);
    Route::post('make-payment', [PaymentController::class, 'makePayment']);
    Route::post('save-shipping-address', [PaymentController::class, 'saveShippingAddress']);
    Route::post('file-upload', [FunctionsController::class, 'uploadFile']);

    Route::post('giveaway/place-prediction', [APIController::class, 'placePrediction']);
    Route::get('giveaway/get-predictions', [APIController::class, 'getPredictions']);

    Route::post('client-mockup-file-upload', [FunctionsController::class, 'uploadClientMockups']);
    Route::post('create-client', [FunctionsController::class, 'create_client']);


});

Route::prefix("payment")->group(function () {
    Route::post('check-paybill-balance', [PaymentController::class, 'check_paybill_balance']);

    Route::post('callback', [PaymentController::class, 'callback']);
    Route::post('queue-timeout', [PaymentController::class, 'timeout']);
    Route::post('result', [PaymentController::class, 'result']);

    Route::post('balance-result-url', [PaymentController::class, 'balanceResultUrl']);


    Route::post('/c2b/register-url', [PaymentController::class, 'c2b_register_url']);
    Route::post('/c2b/confirmation-url', [PaymentController::class, 'c2b_confirmation_url']);
    Route::post('/c2b/validation-url', [PaymentController::class, 'c2b_validation_url']);

    Route::prefix("/b2c")->group(function () {
        Route::post('/transfer', [PaymentController::class, 'b2c_transfer']);
        Route::post('/transfer-result-url', [PaymentController::class, 'b2c_transfer_funds_result_url']);
    });
});

Route::post('cart', [APIController::class, 'get_cart']);

Route::post('error-log', [APIController::class, 'error_log']);
Route::get('filter-transactions', [APIController::class, 'filter_transactions']);
