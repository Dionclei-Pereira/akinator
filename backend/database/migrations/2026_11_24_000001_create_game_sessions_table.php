<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('game_sessions', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('status')->default('playing');
            $table->unsignedInteger('questions_asked')->default(0);
            $table->foreignId('current_question_id')->nullable()->constrained('questions')->nullOnDelete();
            $table->foreignId('guessed_character_id')->nullable()->constrained('characters')->nullOnDelete();
            $table->json('excluded_character_ids')->nullable();
            $table->timestamps();
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('game_sessions');
    }
};
