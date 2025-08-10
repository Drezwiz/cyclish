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
        Schema::create('b2_c_transactions', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->string("name")->nullable();
            $table->string("phone_number")->nullable();
            $table->string("amount")->nullable();
            $table->string("status")->nullable();

            $table->string("ResultDesc")->nullable();
            $table->string("ResultType")->nullable();
            $table->string("ResultCode")->nullable();
            $table->string("OriginatorConversationID")->nullable();
            $table->string("ConversationID")->nullable();
            $table->string("TransactionID")->nullable();

            $table->string("TransactionReceipt")->nullable();
            $table->string("TransactionCompletedDateTime")->nullable();
            $table->string("B2CUtilityAccountAvailableFunds")->nullable();
            $table->string("B2CWorkingAccountAvailableFunds")->nullable();
            $table->string("B2CRecipientIsRegisteredCustomer")->nullable();
            $table->string("B2CChargesPaidAccountAvailableFunds")->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('b2_c_transactions');
    }
};
