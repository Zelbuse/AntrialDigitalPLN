<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('queues', function (Blueprint $table) {
            $table->id();
            $table->string('queue_number')->unique();
            $table->foreignId('service_id')->constrained()->onDelete('cascade');
            $table->string('customer_name');
            $table->string('customer_id')->nullable();
            $table->string('email');
            $table->string('nik', 16)->nullable();
            $table->enum('loket', ['1', '2']);
            $table->enum('status', ['waiting', 'processing', 'completed', 'cancelled'])->default('waiting');
            $table->timestamp('called_at')->nullable();
            $table->timestamp('served_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->integer('wait_duration')->nullable();
            $table->integer('service_duration')->nullable();
            $table->foreignId('served_by')->nullable()->constrained('users')->onDelete('set null');
            $table->integer('recall_count')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('queues');
    }
};
