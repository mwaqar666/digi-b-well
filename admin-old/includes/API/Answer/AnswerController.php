<?php

namespace DigiB\API\Answer;

use DigiB\Http\Exceptions\NotFoundException;
use DigiB\Models\Answer;

class AnswerController
{
    public function index(): array
    {
        $answers = Answer::all()->toArray();

        return compact('answers');
    }

    public function show(string $ansUuid): array
    {
        $answer = Answer::whereAnsUuid($ansUuid)->first();

        if ($answer) {
            return compact('answer');
        }

        throw new NotFoundException;
    }

    public function store(CreateOrUpdateAnswerRequest $request): array
    {
        $answer = Answer::create($request->validated());

        return compact('answer');
    }

    public function update(CreateOrUpdateAnswerRequest $request, string $ansUuid): array
    {
        $answer = Answer::whereAnsUuid($ansUuid)->first();

        if (! $answer) {
            throw new NotFoundException;
        }

        $answer->update($request->validated());

        return compact('answer');
    }

    public function destroy(string $ansUuid): array
    {
        $answer = Answer::whereAnsUuid($ansUuid)->first();

        if (! $answer) {
            throw new NotFoundException;
        }

        $deleted = $answer->delete() ?? false;

        return compact('deleted');
    }
}
