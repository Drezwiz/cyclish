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
        Schema::create('pending_user_verifications', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->text("otp");
            $table->string("email")->nullable();
            $table->string("phone_number")->nullable();
            $table->dateTime("expires_at");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pending_user_verifications');
    }
};
