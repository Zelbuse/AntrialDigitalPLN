<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('queues', function (Blueprint $table) {
            $table->integer('rating')->nullable()->after('status');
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
