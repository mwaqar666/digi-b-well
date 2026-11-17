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
        Schema::create("sections", function (Blueprint $table) {
            $table->unsignedTinyInteger("section_id")->autoIncrement()->primary();
            $table->string("code", 50)->unique();
            $table->unsignedTinyInteger("sort_order");
            $table->boolean("is_active")->default(false);
            $table->timestamp("created_at")->useCurrent();
            $table->timestamp("updated_at")->useCurrent()->useCurrentOnUpdate();
            $table->timestamp("deleted_at")->nullable();
        });

        Schema::create("section_translations", function (Blueprint $table) {
            $table->unsignedSmallInteger("st_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("section_id");
            $table->string("language_code", 2);
            $table->text("title");
            $table->text("description")->nullable();

            $table->foreign("section_id")->references("section_id")->on("sections")->cascadeOnDelete();
            $table->foreign("language_code")->references("code")->on("languages")->cascadeOnDelete();
        });

        Schema::create("participant_type_sections", function (Blueprint $table) {
            $table->unsignedSmallInteger("pts_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("pt_id");
            $table->unsignedTinyInteger("section_id");

            $table->foreign("pt_id")->references("pt_id")->on("participant_types")->cascadeOnDelete();
            $table->foreign("section_id")->references("section_id")->on("sections")->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("participant_type_sections");
        Schema::dropIfExists("section_translations");
        Schema::dropIfExists("sections");
    }
};
