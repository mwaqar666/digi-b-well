<?php

namespace DigiB\Contracts;

interface IValidatable
{
    /**
     * Returns the validation rules.
     *
     * @return array<string, array|\DigiB\Validation\Rules\ValidationRule>
     */
    public function rules(): array;

    /**
     * Validates the request.
     * Throws ValidationException on failure.
     */
    public function validate(): void;
}
