<?php

namespace DigiB\API\Language;

use DigiB\Validation\FormRequest;

class CreateOrUpdateLanguageRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'lang_name' => ['required', 'string', 'min:3', 'max:255'],
            'lang_symbol' => ['required', 'string', 'min:2', 'max:10'],
        ];
    }
}
