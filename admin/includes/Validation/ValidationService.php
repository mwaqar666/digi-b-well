<?php

namespace DigiB\Validation;

class ValidationService
{
    public function __construct(private RuleParser $parser) {}

    /**
     * Validate a FormRequest against its declared rules.
     * Throws ValidationException on the first failing rule.
     */
    public function validate(FormRequest $request): void
    {
        $validatedData = [];

        foreach ($request->rules() as $param => $ruleSet) {
            $value = $request->get($param);

            foreach ($this->parser->parse($ruleSet) as $rule) {
                $rule->validate($param, $value);
            }

            $validatedData[$param] = $value;
        }

        $request->setValidatedData($validatedData);
    }
}
