<?php

namespace DigiB\Validation;

use DigiB\Http\Exceptions\InternalServerException;
use DigiB\Validation\Rules\ValidationRule;

class RuleRegistry
{
    /**
     * @var array<string, class-string<ValidationRule>>
     */
    private array $rules = [];

    /**
     * Register a rule class by its own identifier.
     *
     * @param  class-string<ValidationRule>  $ruleClass
     */
    public function register(string $ruleClass): void
    {
        $this->rules[$ruleClass::identifier()] = $ruleClass;
    }

    /**
     * Resolve a rule class by its string identifier.
     *
     * @return class-string<ValidationRule>
     *
     * @throws InternalServerException
     */
    public function resolve(string $identifier): string
    {
        return $this->rules[$identifier] ?? throw new InternalServerException("Unknown validation rule: {$identifier}");
    }
}
