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
        Schema::create('client_designs', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->string("client_name")->nullable();
            $table->string("client_name_slug")->nullable();
            $table->text("description")->nullable();
            $table->string("thumbnail")->nullable();
            $table->json("images")->nullable();
            $table->boolean("status")->default(1);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('client_designs');
    }
};
