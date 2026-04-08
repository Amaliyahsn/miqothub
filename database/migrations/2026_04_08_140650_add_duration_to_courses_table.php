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
    Schema::table('courses', function (Blueprint $table) {
        // value durasi (misal: 15, 10, 1)
        $table->integer('duration_value')->nullable()->after('price'); 
        // satuan durasi
        $table->enum('duration_unit', ['minutes', 'days', 'months', 'years'])->nullable()->after('duration_value');
    });
}

public function down(): void
{
    Schema::table('courses', function (Blueprint $table) {
        $table->dropColumn(['duration_value', 'duration_unit']);
    });
}
};
