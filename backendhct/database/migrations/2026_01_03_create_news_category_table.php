<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('news_category')) {
            Schema::create('news_category', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('news_id')->index();
                $table->unsignedBigInteger('category_id')->index();
                $table->timestamps();

                $table->foreign('news_id')->references('id')->on('news')->onDelete('cascade');
                $table->foreign('category_id')->references('id')->on('categories')->onDelete('cascade');
                $table->unique(['news_id', 'category_id']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('news_category');
    }
};
