<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Min implements ValidationRule
{
    public function __construct(private readonly int $min) {}

    public function validate(string $param, mixed $value): void
    {
        $passes = false;

        if (is_numeric($value)) {
            $passes = (float) $value >= $this->min;
        }

        if (is_string($value)) {
            $passes = strlen((string) $value) >= $this->min;
        }

        if ($passes) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must be at least {$this->min}.");
    }
}
