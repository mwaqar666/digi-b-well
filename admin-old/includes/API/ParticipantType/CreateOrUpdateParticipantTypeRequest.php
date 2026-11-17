<?php

namespace DigiB\API\ParticipantType;

use DigiB\Validation\FormRequest;

class CreateOrUpdateParticipantTypeRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'pt_name' => ['required', 'string', 'min:5', 'max:255'],
        ];
    }
}
