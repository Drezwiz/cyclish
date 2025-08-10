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
        Schema::create('leagues', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->string("name");
            $table->text("description")->nullable();
            $table->text("slug");
            $table->text("image")->nullable();
            $table->integer("status")->default(1);
            $table->uuid("country_id")->nullable();
            $table->foreign("country_id")->references("id")->on("countries");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leagues');
    }
};
