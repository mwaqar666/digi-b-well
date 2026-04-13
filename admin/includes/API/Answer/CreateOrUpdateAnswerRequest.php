<?php

namespace DigiB\API\Answer;

use DigiB\Validation\FormRequest;

class CreateOrUpdateAnswerRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            "ans_text" => ["required", "string", "min:5", "max:255"],
            "ans_value" => ["required", "numeric", "min:1"],
        ];
    }
}
