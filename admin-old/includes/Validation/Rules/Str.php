<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Str implements ValidationRule
{
    public static function identifier(): string
    {
        return 'string';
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
        if (is_string($value)) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must be a string.");
    }
}
