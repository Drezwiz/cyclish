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
        Schema::table('client_designs', function (Blueprint $table) {
            $table->dropColumn('id');
        });

        Schema::table('client_designs', function (Blueprint $table) {
            // Add new UUID id column as primary key
            $table->uuid('id')->primary();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('client_designs', function (Blueprint $table) {
            $table->dropColumn('id');
        });

        Schema::table('client_designs', function (Blueprint $table) {
            $table->id()->first();
        });
    }
};
