<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

class Max implements ValidationRule
{
    private int $max;

    public function __construct(int|string $max)
    {
        $this->max = (int) $max;
    }

    public static function identifier(): string
    {
        return "max";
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
