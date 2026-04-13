<?php

namespace DigiB\Validation\Contracts;

interface Validatable
{
    /**
     * Returns the validation rules.
     *
     * @return array<string, array<string|ValidationRule>>
     */
    public function rules(): array;

    /**
     * Validates the request.
     *
     * @throws ValidationException
     */
    public function validate(): void;
}
