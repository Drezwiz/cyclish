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
        Schema::create('paybill_balances', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->string("working_account");
            $table->string("float_account");
            $table->string("utility_account");
            $table->string("charges_paid");
            $table->string("organization_settlement_account");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('paybill_balances');
    }
};
