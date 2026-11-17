<?php

namespace DigiB\Validation;

use DigiB\Http\Exceptions\InternalServerException;
use DigiB\Validation\Rules\ValidationRule;

class RuleParser
{
    public function __construct(private RuleRegistry $registry) {}

    /**
     * Parse a rule definition into an array of ValidationRule instances.
     *
     * Accepts:
     *   - A mixed array:            [new Required(), "min:5", new Max(255)]
     *
     * @return ValidationRule[]
     */
    public function parse(array $rules): array
    {
        $resolved = [];

        foreach ($rules as $rule) {
            if ($rule instanceof ValidationRule) {
                $resolved[] = $rule;

                continue;
            }

            $resolved[] = $this->parseString($rule);
        }

        return $resolved;
    }

    /**
     * Parse a single rule string like "max:255" or "required".
     */
    private function parseString(string $rule): ValidationRule
    {
        // Split into identifier and rule parameters
        [$identifier, $paramString] = array_pad(explode(':', $rule, 2), 2, null);

        // Split parameters into an array
        $params = $paramString !== null ? explode(',', $paramString) : [];
        $paramCount = count($params);

        $ruleClass = $this->registry->resolve($identifier);

        $required = $ruleClass::requiredParameterCount();
        $optional = $ruleClass::optionalParameterCount();
        $total = $required + $optional;

        if ($paramCount < $required || $paramCount > $total) {
            throw new InternalServerException("Rule {$identifier} expects {$required} required and {$optional} optional parameter(s), {$paramCount} given.");
        }

        return new $ruleClass(...$params);
    }
}
