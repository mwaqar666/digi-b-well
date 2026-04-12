<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Str implements ValidationRule
{
    public function validate(string $param, mixed $value): void
    {
        if (is_string($value)) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must be a string.");
    }
}
