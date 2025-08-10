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
        Schema::create('pickup_mtaani_agents', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->text('agent_name');
            $table->uuid("pickup_mtaani_location_id")->nullable();
            $table->foreign("pickup_mtaani_location_id")->references("id")->on("pickup_mtaani_locations");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pickup_mtaani_agents');
    }
};
