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
        Schema::create('order_items', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->uuid("user_id");
            $table->foreign("user_id")->references("id")->on("users");

            $table->uuid("order_id");
            $table->foreign("order_id")->references("id")->on("orders");

            $table->uuid("product_id");
            $table->foreign("product_id")->references("id")->on("products");

            $table->string('amount');
            $table->integer('quantity');
            $table->string('color')->nullable();
            $table->string('size')->nullable();
            $table->string('material')->default("Cotton");
            $table->string('status')->default(0)->comment("-1-deleted 0-incomplete 1-complete 2-pending");
            $table->boolean('delivered')->default(0);
            $table->uuid("shipping_address_id")->nullable();
            $table->foreign("shipping_address_id")->references("id")->on("shipping_addresses");
            $table->uuid("coupon_id")->nullable();
            $table->foreign("coupon_id")->references("id")->on("coupons");
            $table->boolean('discounted')->default(0);
            $table->string('sale_price')->nullable();
            $table->string('sale_percentage')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
