<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string("oid")->nullable();
            $table->timestamps();

            $table->uuid("user_id");
            $table->foreign("user_id")->references("id")->on("users");
            $table->string('phone_number')->nullable();
            $table->string('paypal_email')->nullable();
            $table->text('reference_number');
            $table->text('order_number')->nullable();
            $table->string('amount');
            $table->integer('order_items_number');
            $table->string('status')->default("0")->comment("-1-deleted 0-incomplete 1-complete 2-pending");
            $table->string('delivered')->default("0");
            $table->string('receipted')->default("0");
            $table->uuid("shipping_address_id")->nullable();
            $table->foreign("shipping_address_id")->references("id")->on("shipping_addresses");
            $table->uuid("coupon_id")->nullable();
            $table->foreign("coupon_id")->references("id")->on("coupons");
            $table->string('discounted')->default("0");
            $table->string('sale_price')->nullable();
            $table->string('sale_percentage')->nullable();


        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
