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
        Schema::create("questions", function (Blueprint $table) {
            $table->unsignedSmallInteger("question_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("pt_id");
            $table->unsignedTinyInteger("section_id");
            $table->unsignedTinyInteger("qg_id");
            $table->unsignedSmallInteger("sort_order");
            $table->boolean("is_active")->default(false);
            $table->timestamp("created_at")->useCurrent();
            $table->timestamp("updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->timestamp("deleted_at")->nullable();

            $table->foreign("pt_id")->references("pt_id")->on("participant_types")->restrictOnDelete();
            $table->foreign("section_id")->references("section_id")->on("sections")->restrictOnDelete();
            $table->foreign("qg_id")->references("qg_id")->on("question_groups")->restrictOnDelete();

            $table->index(["pt_id", "section_id", "qg_id", "sort_order"], "idx_questions_active_lookup");
        });

        Schema::create("question_translations", function (Blueprint $table) {
            $table->unsignedSmallInteger("qt_id")->autoIncrement()->primary();
            $table->unsignedSmallInteger("question_id");
            $table->string("language_code", 2);
            $table->text("body");

            $table->foreign("question_id")->references("question_id")->on("questions")->cascadeOnDelete();
            $table->foreign("language_code")->references("code")->on("languages")->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("question_translations");
        Schema::dropIfExists("questions");
    }
};
