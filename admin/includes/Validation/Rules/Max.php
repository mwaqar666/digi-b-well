<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Max implements ValidationRule
{
    public function __construct(private readonly int $max) {}

    public function validate(string $param, mixed $value): void
    {
        $passes = false;

        if (is_numeric($value)) {
            $passes = (float) $value <= $this->max;
        }

        if (is_string($value)) {
            $passes = strlen($value) <= $this->max;
        }

        if ($passes) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must not exceed {$this->max}.");
    }
}
