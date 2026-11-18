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
        Schema::create("participant_types", function (Blueprint $table) {
            $table->unsignedTinyInteger("pt_id")->autoIncrement()->primary();
            $table->string("code", 50)->unique();
            $table->string("name", 100);
            $table->text("description")->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("participant_types");
    }
};
