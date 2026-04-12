<?php

/**
 * Application REST API Routes
 *
 * This is the single source of truth for all API route definitions.
 * Only route declarations belong here — no business logic.
 *
 * All routes are registered under the 'digib/v1' namespace,
 * making the full URL: /wp-json/digib/v1/{path}
 */

use DigiB\API\Controllers\AnswerController;
use DigiB\API\Controllers\AttemptStatusController;
use DigiB\API\Controllers\LanguageController;
use DigiB\API\Controllers\ParticipantTypeController;
use DigiB\API\Controllers\SectionController;
use DigiB\Routing\Router;

// -------------------------------------------------------------------------
// Sections
// -------------------------------------------------------------------------

Router::group("sections", function () {
    Router::get("", [SectionController::class, "index"]);
    Router::post("", [SectionController::class, "store"]);
    Router::get("{id}", [SectionController::class, "show"]);
    Router::put("{id}", [SectionController::class, "update"]);
    Router::delete("{id}", [SectionController::class, "destroy"]);
});

// -------------------------------------------------------------------------
// Participant Types
// -------------------------------------------------------------------------

Router::group("participant-types", function () {
    Router::get("", [ParticipantTypeController::class, "index"]);
    Router::post("", [ParticipantTypeController::class, "store"]);
    Router::get("{id}", [ParticipantTypeController::class, "show"]);
    Router::put("{id}", [ParticipantTypeController::class, "update"]);
    Router::delete("{id}", [ParticipantTypeController::class, "destroy"]);
});

// -------------------------------------------------------------------------
// Languages
// -------------------------------------------------------------------------

Router::group("languages", function () {
    Router::get("", [LanguageController::class, "index"]);
    Router::post("", [LanguageController::class, "store"]);
    Router::get("{id}", [LanguageController::class, "show"]);
    Router::put("{id}", [LanguageController::class, "update"]);
    Router::delete("{id}", [LanguageController::class, "destroy"]);
});

// -------------------------------------------------------------------------
// Answers
// -------------------------------------------------------------------------

Router::group("answers", function () {
    Router::get("", [AnswerController::class, "index"]);
    Router::post("", [AnswerController::class, "store"]);
    Router::get("{id}", [AnswerController::class, "show"]);
    Router::put("{id}", [AnswerController::class, "update"]);
    Router::delete("{id}", [AnswerController::class, "destroy"]);
});

// -------------------------------------------------------------------------
// Attempt Statuses
// -------------------------------------------------------------------------

Router::group("attempt-statuses", function () {
    Router::get("", [AttemptStatusController::class, "index"]);
    Router::post("", [AttemptStatusController::class, "store"]);
    Router::get("{id}", [AttemptStatusController::class, "show"]);
    Router::put("{id}", [AttemptStatusController::class, "update"]);
    Router::delete("{id}", [AttemptStatusController::class, "destroy"]);
});
