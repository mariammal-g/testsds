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
        Schema::create('contract_reviewers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('contract_id')->constrained('contracts')->cascadeOnDelete();
            $table->unsignedBigInteger('reviewer_user_id')->index();
            $table->unsignedInteger('sequence_order')->default(1)->index();
            $table->enum('review_mode', ['ordered','shuffled'])->default('ordered');
            $table->enum('status', ['pending','approved','declined'])->default('pending')->index();
            $table->dateTime('acted_at')->nullable();
            $table->text('decline_reason')->nullable();
            $table->timestamps();

            $table->unique(['contract_id','reviewer_user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contract_reviewers');
    }
};
