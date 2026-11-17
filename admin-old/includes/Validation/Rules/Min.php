<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Min implements ValidationRule
{
    private int $min;

    public function __construct(int|string $min)
    {
        $this->min = (int) $min;
    }

    public static function identifier(): string
    {
        return 'min';
    }

    public static function requiredParameterCount(): int
    {
        return 1;
    }

    public static function optionalParameterCount(): int
    {
        return 0;
    }

    public function validate(string $param, mixed $value): void
    {
        $passes = false;

        if (is_numeric($value)) {
            $passes = (float) $value >= $this->min;
        }

        if (is_string($value)) {
            $passes = strlen($value) >= $this->min;
        }

        if ($passes) {
            return;
        }

        throw new ValidationException($param, "The {$param} field must be at least {$this->min}.");
    }
}
