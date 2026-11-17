<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Required implements ValidationRule
{
    public static function identifier(): string
    {
        return 'required';
    }

    public static function requiredParameterCount(): int
    {
        return 0;
    }

    public static function optionalParameterCount(): int
    {
        return 0;
    }

    public function validate(string $param, mixed $value): void
    {
        if ($value !== null && $value !== '') {
            return;
        }

        throw new ValidationException($param, "The {$param} field is required.");
    }
}
