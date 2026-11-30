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
        Schema::create("stress_classes", function (Blueprint $table) {
            $table->unsignedTinyInteger("sc_id")->autoIncrement()->primary();
            $table->string("code", 20);
            $table->string("name", 100);
        });

        Schema::create("section_stress_classes", function (Blueprint $table) {
            $table->unsignedSmallInteger("ssc_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("sc_id");
            $table->unsignedTinyInteger("section_id");

            $table->foreign("sc_id")->references("sc_id")->on("stress_classes")->cascadeOnDelete();
            $table->foreign("section_id")->references("section_id")->on("sections")->cascadeOnDelete();
        });

        Schema::create("participant_stress", function (Blueprint $table) {
            $table->unsignedSmallInteger("ps_id")->autoIncrement()->primary();
            $table->unsignedTinyInteger("pt_id");
            $table->unsignedSmallInteger("ssc_id");

            $table->foreign("pt_id")->references("pt_id")->on("participant_types")->cascadeOnDelete();
            $table->foreign("ssc_id")->references("ssc_id")->on("section_stress_classes")->cascadeOnDelete();
        });

        Schema::create("participant_stress_translations", function (Blueprint $table) {
            $table->unsignedSmallInteger("pst_id")->autoIncrement()->primary();
            $table->unsignedSmallInteger("ps_id");
            $table->string("language_code", 2);
            $table->text("body");

            $table->foreign("ps_id")->references("ps_id")->on("participant_stress")->cascadeOnDelete();
            $table->foreign("language_code")->references("code")->on("languages")->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("participant_stress_translations");
        Schema::dropIfExists("participant_stress");
        Schema::dropIfExists("section_stress_classes");
        Schema::dropIfExists("stress_classes");
    }
};
