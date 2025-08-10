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
        Schema::create('blogs', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->timestamps();

            $table->uuid("user_id");
            $table->foreign("user_id")->references("id")->on("users");
            $table->text("title");
            $table->text("slug");
            $table->text("content");
            $table->text("preview");
            $table->text("image");
            $table->integer("status")->default(1);
            $table->integer("comment_count")->default(0);
            $table->integer("like_count")->default(0);
            $table->integer("view_count")->default(0);
            $table->uuid("category_id");
            $table->foreign("category_id")->references("id")->on("blog_categories");
            $table->boolean("featured")->default(0);
            $table->string("read_time")->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
