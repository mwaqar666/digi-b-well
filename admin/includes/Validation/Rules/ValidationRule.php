<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

interface ValidationRule
{
    /**
     * The string identifier used in rule definitions.
     */
    public static function identifier(): string;

    /**
     * Number of colon-separated parameters that are mandatory.
     */
    public static function requiredParameterCount(): int;

    /**
     * Number of colon-separated parameters that are optional.
     */
    public static function optionalParameterCount(): int;

    /**
     * Execute the validation rule.
     * Throws ValidationException on failure.
     *
     * @param string $param
     * @param mixed $value
     * @throws ValidationException
     */
    public function validate(string $param, mixed $value): void;
}
