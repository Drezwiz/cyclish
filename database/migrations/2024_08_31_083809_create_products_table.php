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
        Schema::create('products', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->string("oid")->nullable();
            $table->text("name");
            $table->text("description");
            $table->uuid("category_id")->nullable();
            $table->foreign("category_id")->references("id")->on("categories");
            $table->uuid("sub_category_id")->nullable();
            $table->foreign("sub_category_id")->references("id")->on("sub_categories");
            $table->uuid("sub_sub_category_id")->nullable();
            $table->foreign("sub_sub_category_id")->references("id")->on("sub_sub_categories");
            $table->uuid("product_type_id")->nullable();
            $table->foreign("product_type_id")->references("id")->on("product_types");
            $table->text("slug");
            $table->uuid("brand_id")->nullable();
            $table->foreign("brand_id")->references("id")->on("brands");
            $table->string("price");
            $table->boolean("discounted")->default(0);
            $table->string("sale_price")->nullable();
            $table->dateTime("sale_start_date")->nullable();
            $table->dateTime("sale_end_date")->nullable();
            $table->json("images")->nullable();
            $table->string("sale_percentage")->nullable();
            $table->json("sizes")->nullable();
            $table->json("colors")->nullable();
            $table->json("materials")->nullable();
            $table->uuid("gender_id")->nullable();
            $table->foreign("gender_id")->references("id")->on("genders");
            $table->integer("count_in_stock")->default(1);
            $table->boolean("featured")->default(0);
            $table->integer("status")->default(1)->comment("0-deleted 1-active 2-inactive");
            $table->json("saved_by")->nullable();
            $table->uuid("team_id")->nullable();
            $table->foreign("team_id")->references("id")->on("teams");
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};