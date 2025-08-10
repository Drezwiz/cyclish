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
        Schema::create('product_types', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->text("name");
            $table->text("description")->nullable();
            $table->text("image")->nullable();
            $table->text("slug")->nullable();
            $table->integer("status")->default(1);
            $table->text("icon")->nullable();
            $table->uuid("sub_sub_category_id");
            $table->foreign("sub_sub_category_id")->references("id")->on("sub_sub_categories");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_types');
    }
};
