<?php

namespace DigiB\API\Section;

use DigiB\Validation\FormRequest;

class CreateOrUpdateSectionRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'sec_name' => ['required', 'string', 'min:5', 'max:255'],
        ];
    }
}
