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
        Schema::create("question_groups", function (Blueprint $table) {
            $table->unsignedTinyInteger("qg_id")->autoIncrement()->primary();
            $table->string("code", 50)->unique();
            $table->unsignedTinyInteger("sort_order");
        });

        Schema::create("question_group_translations", function (Blueprint $table) {
            $table->unsignedSmallInteger("qgt_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("qg_id");
            $table->string("language_code", 2);
            $table->text("title");
            $table->text("description")->nullable();

            $table->foreign("qg_id")->references("qg_id")->on("question_groups")->cascadeOnDelete();
            $table->foreign("language_code")->references("code")->on("languages")->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("question_group_translations");
        Schema::dropIfExists("question_groups");
    }
};
