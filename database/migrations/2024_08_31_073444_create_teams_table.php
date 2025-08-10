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
        Schema::create('teams', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->string("name");
            $table->text("description");
            $table->text("slug");
            $table->text("image");
            $table->integer("status")->default(1);
            $table->uuid("league_id")->nullable();
            $table->foreign("league_id")->references("id")->on("leagues");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('teams');
    }
};
