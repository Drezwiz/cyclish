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
        Schema::create('shipping_addresses', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->uuid("user_id")->nullable();
            $table->foreign("user_id")->references("id")->on("users");
            $table->string('location_name')->nullable();
            $table->string('location_longitude')->nullable();
            $table->string('location_latitude')->nullable();
            $table->uuid("pickup_mtaani_agent_id")->nullable();
            $table->foreign("pickup_mtaani_agent_id")->references("id")->on("pickup_mtaani_agents");
            $table->integer('status')->default(1);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shipping_addresses');
    }
};
