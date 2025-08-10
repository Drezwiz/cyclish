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
        Schema::create('product_variations', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->string("price");
            $table->json("images")->nullable();

            $table->uuid("color_id")->nullable();
            $table->foreign("color_id")->references("id")->on("colors");

            $table->uuid("size_id")->nullable();
            $table->foreign("size_id")->references("id")->on("sizes");

            $table->uuid("material_id")->nullable();
            $table->foreign("material_id")->references("id")->on("materials");

            $table->integer("count_in_stock")->default(1);
            $table->integer("status")->default(1)->comment("0-deleted 1-active 2-inactive");

            $table->uuid("product_id")->nullable();
            $table->foreign("product_id")->references("id")->on("products");
            $table->boolean("discounted")->default(0);
            $table->string("sale_price")->nullable();
            $table->string("sale_percentage")->nullable();
            $table->dateTime("sale_start_date")->nullable();
            $table->dateTime("sale_end_date")->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_variations');
    }
};
