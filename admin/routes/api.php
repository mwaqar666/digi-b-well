<?php

/**
 * Application REST API Routes
 *
 * This is the single source of truth for all API route definitions.
 * Only route declarations belong here — no business logic.
 *
 * All routes are registered under the 'digib' namespace,
 * making the full URL: /wp-json/digib/{path}
 */

use DigiB\API\ParticipantType\ParticipantTypeController;
use DigiB\API\Section\SectionController;
use DigiB\API\QuestionType\QuestionTypeController;
use DigiB\API\Language\LanguageController;
use DigiB\API\Answer\AnswerController;
use DigiB\API\AttemptStatus\AttemptStatusController;
use DigiB\Http\Middlewares\AdminMiddleware;
use DigiB\Routing\Router;

Router::middleware([AdminMiddleware::class], function () {
    Router::group("participant-type", function () {
        Router::get("", [ParticipantTypeController::class, "index"]);
        Router::post("", [ParticipantTypeController::class, "store"]);
        Router::get("{ptUuid}", [ParticipantTypeController::class, "show"]);
        Router::put("{ptUuid}", [ParticipantTypeController::class, "update"]);
        Router::delete("{ptUuid}", [ParticipantTypeController::class, "destroy"]);
    });

    Router::group("section", function () {
        Router::get("", [SectionController::class, "index"]);
        Router::post("", [SectionController::class, "store"]);
        Router::get("{secUuid}", [SectionController::class, "show"]);
        Router::put("{secUuid}", [SectionController::class, "update"]);
        Router::delete("{secUuid}", [SectionController::class, "destroy"]);
    });

    Router::group("question-type", function () {
        Router::get("", [QuestionTypeController::class, "index"]);
        Router::post("", [QuestionTypeController::class, "store"]);
        Router::get("{qtUuid}", [QuestionTypeController::class, "show"]);
        Router::put("{qtUuid}", [QuestionTypeController::class, "update"]);
        Router::delete("{qtUuid}", [QuestionTypeController::class, "destroy"]);
    });

    Router::group("language", function () {
        Router::get("", [LanguageController::class, "index"]);
        Router::post("", [LanguageController::class, "store"]);
        Router::get("{langUuid}", [LanguageController::class, "show"]);
        Router::put("{langUuid}", [LanguageController::class, "update"]);
        Router::delete("{langUuid}", [LanguageController::class, "destroy"]);
    });

    Router::group("answer", function () {
        Router::get("", [AnswerController::class, "index"]);
        Router::post("", [AnswerController::class, "store"]);
        Router::get("{ansUuid}", [AnswerController::class, "show"]);
        Router::put("{ansUuid}", [AnswerController::class, "update"]);
        Router::delete("{ansUuid}", [AnswerController::class, "destroy"]);
    });

    Router::group("attempt-status", function () {
        Router::get("", [AttemptStatusController::class, "index"]);
        Router::post("", [AttemptStatusController::class, "store"]);
        Router::get("{asUuid}", [AttemptStatusController::class, "show"]);
        Router::put("{asUuid}", [AttemptStatusController::class, "update"]);
        Router::delete("{asUuid}", [AttemptStatusController::class, "destroy"]);
    });
});
