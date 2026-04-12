<?php

namespace DigiB\Validation;

use DigiB\Validation\Exceptions\ValidationException;
use DigiB\Validation\Rules\ValidationRule;

class ValidationService
{
    /**
     * Executes the rules returned by the FormRequest.
     * Rules throw ValidationException directly on failure.
     *
     * @param FormRequest $request
     * @throws ValidationException
     */
    public function validate(FormRequest $request): void
    {
        $rules = $request->rules();
        $validatedData = [];

        foreach ($rules as $param => $paramRules) {
            if (!is_array($paramRules)) {
                $paramRules = [$paramRules];
            }

            $value = $request->get($param);

            foreach ($paramRules as $rule) {
                if ($rule instanceof ValidationRule) {
                    $rule->validate($param, $value);
                }
            }

            $validatedData[$param] = $value;
        }

        $request->setValidatedData($validatedData);
    }
}
