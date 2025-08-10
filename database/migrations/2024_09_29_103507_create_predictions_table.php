<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up(): void
    {
        Schema::create('predictions', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->uuid("user_id");
            $table->foreign("user_id")->references("id")->on("users");
            $table->integer("stake_amount")->default(0);
            $table->uuid("giveaway_id");
            $table->foreign("giveaway_id")->references("id")->on("giveaways");
            $table->integer("status")->default(1)->comment("0-inactive 1-ative");
            $table->string("team_1_score")->default("0")->nullable();
            $table->string("team_2_score")->default("0")->nullable();
            $table->boolean("other")->default(null);
        });
    }

   
    public function down(): void
    {
        Schema::dropIfExists('predictions');
    }
};
