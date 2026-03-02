<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('news', function (Blueprint $table) {
            // Tambah column baru untuk JSON categories
            $table->json('category_ids')->nullable()->after('category_id');
        });

        // Migrate existing category_id values ke JSON array format
        DB::statement('UPDATE news SET category_ids = JSON_ARRAY(category_id) WHERE category_id IS NOT NULL');
    }

    public function down(): void
    {
        Schema::table('news', function (Blueprint $table) {
            $table->dropColumn('category_ids');
        });
    }
};
