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
        Schema::create('transactions', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->string("merchant_request_id")->nullable();
            $table->string("checkout_request_id")->nullable();
            $table->string("result_description")->nullable();
            $table->string("customer_message")->nullable();
            $table->string("result_code")->nullable();
            $table->string("mpesa_receipt_number")->nullable();
            $table->string("amount")->nullable();
            $table->string("phone_number")->nullable();
            $table->uuid("user_id");
            $table->foreign("user_id")->references("id")->on("users");
            $table->string("status")->default("0");

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
