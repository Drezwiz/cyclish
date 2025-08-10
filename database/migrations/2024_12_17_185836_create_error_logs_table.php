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
        Schema::create('error_logs', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->text("source")->nullable();
            $table->string("code")->nullable();
            $table->text("short_message")->nullable();
            $table->text("full_message")->nullable();
            $table->uuid("user_id")->nullable();
            $table->foreign("user_id")->references("id")->on("users");

            // ---Add action, page, api route
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('error_logs');
    }
};
