<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up()
    {
        // Hapus data lama yang corrupt
        DB::table('queues')->update([
            'rating' => null,
            'review' => null
        ]);
        
        Schema::table('queues', function (Blueprint $table) {
            // Drop kolom lama
            $table->dropColumn(['rating', 'review']);
        });

        Schema::table('queues', function (Blueprint $table) {
            // Tambah lagi dengan tipe yang benar
            $table->unsignedTinyInteger('rating')->nullable()->after('status');
            $table->text('review')->nullable()->after('rating');
        });
    }

    public function down()
    {
        Schema::table('queues', function (Blueprint $table) {
            $table->dropColumn(['rating', 'review']);
        });
    }
};
