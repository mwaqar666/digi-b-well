<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Numeric implements ValidationRule
{
    public static function identifier(): string
    {
        return 'numeric';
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
        if (is_numeric($value)) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must be a number.");
    }
}
