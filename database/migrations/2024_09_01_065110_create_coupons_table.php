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
        Schema::create('coupons', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->text("code");
            $table->dateTime("expiry_date")->nullable();
            $table->uuid("user_id")->nullable();
            $table->foreign("user_id")->references("id")->on("users");
            $table->integer("percentage_discount");
            $table->integer("status")->default(1);
            $table->boolean("featured")->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coupons');
    }
};
