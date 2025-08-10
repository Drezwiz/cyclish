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
        Schema::create('categories', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->text("name");
            $table->text("description")->nullable();
            $table->text("image")->nullable();
            $table->text("icon")->nullable();
            $table->text("slug");
            $table->integer("status")->default(1)->comment("0-deleted 1-active 2-inactive");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
