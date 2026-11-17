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
        Schema::create("answer_options", function (Blueprint $table) {
            $table->unsignedTinyInteger("ao_id")->autoIncrement()->primary();
            $table->unsignedSmallInteger("value")->unique();
        });

        Schema::create("answer_option_translations", function (Blueprint $table) {
            $table->unsignedTinyInteger("aot_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("ao_id");
            $table->string("language_code", 2);
            $table->string("body", 100);

            $table->foreign("ao_id")->references("ao_id")->on("answer_options")->cascadeOnDelete();
            $table->foreign("language_code")->references("code")->on("languages")->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("answer_option_translations");
        Schema::dropIfExists("answer_options");
    }
};
