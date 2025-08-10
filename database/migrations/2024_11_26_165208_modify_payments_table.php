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
        Schema::table('payments', function (Blueprint $table) {
            $table->uuid('user_id')->nullable()->change();
            $table->string("merchant_request_id")->nullable();
            $table->string("checkout_request_id")->nullable();
            $table->string("result_description")->nullable();
            $table->string("customer_message")->nullable();
            $table->string("result_code")->nullable();
            $table->string("mpesa_receipt_number")->nullable();
            $table->string("account_number")->nullable();
            $table->string("first_name")->nullable();
            $table->string("last_name")->nullable();
            $table->string("transaction_channel")->nullable();
            $table->string("hashed_phone_number")->nullable();
            $table->enum("transaction_type",["deposit","withdrawal"])->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $table->uuid('user_id')->nullable(false)->change();
        $table->dropColumn('merchant_request_id');
        $table->dropColumn('checkout_request_id');
        $table->dropColumn('result_description');
        $table->dropColumn('customer_message');
        $table->dropColumn('result_code');
        $table->dropColumn('mpesa_receipt_number');
        $table->dropColumn('account_number');
        $table->dropColumn('first_name');
        $table->dropColumn('last_name');
        $table->dropColumn('transaction_channel');
        $table->dropColumn('hashed_phone_number');
        $table->dropColumn('transaction_type');
    }
};
