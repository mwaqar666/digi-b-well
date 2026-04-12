<?php

namespace DigiB\API\Controllers;

use DigiB\Models\Answer;

class AnswerController extends BaseCrudController
{
    protected function getModelClass(): string
    {
        return Answer::class;
    }
}
