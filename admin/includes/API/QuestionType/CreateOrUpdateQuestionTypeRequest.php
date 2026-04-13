<?php

namespace DigiB\API\QuestionType;

use DigiB\Validation\FormRequest;

class CreateOrUpdateQuestionTypeRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            "qt_name" => ["required", "string", "min:5", "max:255"],
        ];
    }
}
