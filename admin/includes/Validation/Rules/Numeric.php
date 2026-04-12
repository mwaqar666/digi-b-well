<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Numeric implements ValidationRule
{
    public function validate(string $param, mixed $value): void
    {
        if (is_numeric($value)) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must be a number.");
    }
}
