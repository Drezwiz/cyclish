<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->uuid("user_id");
            $table->foreign("user_id")->references("id")->on("users");
            $table->uuid("order_id");
            $table->foreign("order_id")->references("id")->on("orders");
            $table->string("phone_number")->nullable();
            $table->string("email")->nullable();
            $table->string("reference_number")->nullable();
            $table->string("amount");
            $table->string("status")->default("0");
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
