<?php

namespace DigiB\API\AttemptStatus;

use DigiB\Validation\FormRequest;

class CreateOrUpdateAttemptStatusRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            "as_name" => ["required", "string", "min:5", "max:255"],
        ];
    }
}
