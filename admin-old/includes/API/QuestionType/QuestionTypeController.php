<?php

namespace DigiB\API\QuestionType;

use DigiB\Http\Exceptions\NotFoundException;
use DigiB\Models\QuestionType;

class QuestionTypeController
{
    public function index(): array
    {
        $questionTypes = QuestionType::all()->toArray();

        return compact('questionTypes');
    }

    public function show(string $qtUuid): array
    {
        $questionType = QuestionType::whereQtUuid($qtUuid)->first();

        if ($questionType) {
            return compact('questionType');
        }

        throw new NotFoundException;
    }

    public function store(CreateOrUpdateQuestionTypeRequest $request): array
    {
        $questionType = QuestionType::create($request->validated());

        return compact('questionType');
    }

    public function update(CreateOrUpdateQuestionTypeRequest $request, string $qtUuid): array
    {
        $questionType = QuestionType::whereQtUuid($qtUuid)->first();

        if (! $questionType) {
            throw new NotFoundException;
        }

        $questionType->update($request->validated());

        return compact('questionType');
    }

    public function destroy(string $qtUuid): array
    {
        $questionType = QuestionType::whereQtUuid($qtUuid)->first();

        if (! $questionType) {
            throw new NotFoundException;
        }

        $deleted = $questionType->delete() ?? false;

        return compact('deleted');
    }
}
