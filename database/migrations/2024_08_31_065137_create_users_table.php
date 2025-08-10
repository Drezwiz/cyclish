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
        Schema::create('users', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string("oid")->nullable();
            $table->string('first_name');
            $table->string('last_name');
            $table->string('username');
            $table->string('phone_number')->nullable();
            $table->string('email')->unique();
            $table->boolean('email_verified')->default(0);
            $table->boolean('phone_verified')->default(0);
            $table->text('profile_picture')->nullable();

            $table->uuid('role_id')->nullable();
            $table->foreign('role_id')->references('id')->on('roles');

            $table->string('password');
            $table->string('google_user_id')->nullable();
            $table->integer('status')->default(3)->comment("0-Deleted 1-Inactive 2-Pending 3-Active");
            $table->boolean('premium')->default(0);
            $table->boolean('verified')->default(0);
            $table->string('location_name')->nullable();
            $table->string('location_longitude')->nullable();
            $table->string('location_latitude')->nullable();
            $table->boolean('accepted_terms')->default(1);
            $table->boolean('email_marketing')->default(1);
            $table->boolean('phone_marketing')->default(1);
            $table->boolean('subscribed_to_newsletter')->default(1);

            $table->string('login_method')->default("emailPassword");
            $table->string('channel')->default("web_shop");

            $table->boolean('should_reset_password')->default(0);

            $table->timestamps();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->uuid('user_id')->nullable();
            $table->foreign('user_id')->references("id")->on("users")->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('sessions');
    }
};
