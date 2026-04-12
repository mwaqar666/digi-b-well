<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Required implements ValidationRule
{
    public function validate(string $param, mixed $value): void
    {
        if ($value !== null && $value !== "") {
            return;
        }

        throw new ValidationException($param, "The {$param} field is required.");
    }
}
