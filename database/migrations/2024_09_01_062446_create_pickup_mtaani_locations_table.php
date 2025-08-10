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
        Schema::create('pickup_mtaani_locations', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->string('location_name');
            $table->integer('delivery_cost')->default(120);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pickup_mtaani_locations');
    }
};
