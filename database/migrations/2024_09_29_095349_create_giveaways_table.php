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
        Schema::create('giveaways', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();
            $table->integer("stake_amount")->default(0);
            $table->integer("extra_stake_amount")->default(20);
            $table->integer("predictions_count")->default(0);
            $table->dateTime("start_date")->nullable();
            $table->dateTime("end_date")->nullable();
            $table->dateTime("stake_closing_date")->nullable();
            $table->uuid("winner_id")->nullable();
            $table->foreign("winner_id")->references("id")->on("users");
            $table->uuid("product_1_id");
            $table->foreign("product_1_id")->references("id")->on("products");
            $table->uuid("product_2_id");
            $table->foreign("product_2_id")->references("id")->on("products");
            $table->uuid("team_1_id");
            $table->foreign("team_1_id")->references("id")->on("teams");
            $table->uuid("team_2_id");
            $table->foreign("team_2_id")->references("id")->on("teams");
            $table->integer("status")->default(1)->comment("0-inactive 1-ative 2-deleted 3-outdated");
            $table->string("team_1_score")->default("0");
            $table->string("team_2_score")->default("0");
            $table->text("slug");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('giveaways');
    }
};
