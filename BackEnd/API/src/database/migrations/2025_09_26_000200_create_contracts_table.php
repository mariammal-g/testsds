<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contracts', function (Blueprint $table) {
            $table->id();

            // Core metadata
            $table->string('name');
            $table->integer('vendor_id');
            $table->unsignedInteger('value')->nullable();
            $table->string('status', 32)->default('under_review');
            $table->foreignId('internal_business_owner_id')->constrained('users');

            // Lookup references
            $table->foreignId('contract_type_id')->nullable()->constrained('contract_types');
            $table->foreignId('department_id')->nullable()->constrained('departments');
            $table->foreignId('net_payment_term_id')->nullable()->constrained('net_payment_terms');

            // Dates
            $table->date('effective_date');
            $table->date('review_deadline');

            // Lifecycle config
            $table->enum('date_mode', ['renewal', 'expiry']);
            $table->date('renewal_date')->nullable();
            $table->boolean('auto_renewal')->nullable();
             $table->unsignedInteger('notice_days')->nullable();
            $table->date('expiry_date')->nullable();

            // Review assignment
            $table->foreignId('assigned_reviewer_id')->nullable()->constrained('users');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contracts');
    }
};


