<?php

namespace DigiB\API\QuestionType;

use DigiB\Models\QuestionType;
use DigiB\Http\Exceptions\NotFoundException;

class QuestionTypeController
{
    public function index(): array
    {
        return QuestionType::all()->toArray();
    }

    public function show(string $qtUuid): array
    {
        $questionType = QuestionType::where("qt_uuid", $qtUuid)->first();

        if ($questionType) return compact("questionType");

        throw new NotFoundException();
    }

    public function store(CreateOrUpdateQuestionTypeRequest $request): array
    {
        $questionType = QuestionType::create($request->validated());

        return compact("questionType");
    }

    public function update(CreateOrUpdateQuestionTypeRequest $request, string $qtUuid): array
    {
        $questionType = QuestionType::where("qt_uuid", $qtUuid)->first();

        if (!$questionType) {
            throw new NotFoundException();
        }

        $questionType->update($request->validated());

        return compact("questionType");
    }

    public function destroy(string $qtUuid): array
    {
        $questionType = QuestionType::where("qt_uuid", $qtUuid)->first();

        if (!$questionType) {
            throw new NotFoundException();
        }

        $deleted = $questionType->delete() ?? false;

        return compact("deleted");
    }
}
