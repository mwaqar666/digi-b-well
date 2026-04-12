<?php

namespace DigiB\Validation\Rules;

use DigiB\Validation\Exceptions\ValidationException;

/**
 * Base interface that every validation rule must implement.
 */
interface ValidationRule
{
    /**
     * Validate a single parameter value.
     * Throws ValidationException on failure, returns void on pass.
     *
     * @param string $param  The parameter name, used in error messages.
     * @param mixed  $value  The value extracted from the request.
     * @throws ValidationException
     */
    public function validate(string $param, mixed $value): void;
}
