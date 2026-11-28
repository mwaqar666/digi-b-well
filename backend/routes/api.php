<?php

use App\Http\Controllers\AnswerOptionController;
use App\Http\Controllers\AssessmentController;
use App\Http\Controllers\LanguageController;
use App\Http\Controllers\ParticipantTypeController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\SectionController;
use Illuminate\Support\Facades\Route;

// Route::get("/user", function (Request $request) {
//     return $request->user();
// })->middleware("auth:sanctum");

Route::prefix("language")->controller(LanguageController::class)->group(function () {
    Route::get("/", "index");
});

Route::prefix("participant-type")->controller(ParticipantTypeController::class)->group(function () {
    Route::get("/", "index");
});

Route::prefix("section")->controller(SectionController::class)->group(function () {
    Route::get("/{participantType:code}", "index");
});

Route::prefix("question")->controller(QuestionController::class)->group(function () {
    Route::get("/{participantType:code}/{section:code}", "index");
});

Route::prefix("answer-option")->controller(AnswerOptionController::class)->group(function () {
    Route::get("/", "index");
});

Route::prefix("assessment")->controller(AssessmentController::class)->group(function () {
    Route::post("/submit", "submit");
});
