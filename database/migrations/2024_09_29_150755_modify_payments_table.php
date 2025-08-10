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
            $table->uuid('order_id')->nullable()->change();
            $table->uuid('prediction_id')->nullable();
            $table->foreign('prediction_id')->references('id')->on('predictions');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('payments', function (Blueprint $table) {
            $table->uuid('order_id')->nullable(false)->change();
            $table->dropForeign(['prediction_id']);
            $table->dropColumn('prediction_id');
        });
    }
};
