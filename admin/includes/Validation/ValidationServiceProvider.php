<?php

namespace DigiB\Validation;

use DigiB\Contracts\ServiceProvider;
use DigiB\Validation\Rules\Max;
use DigiB\Validation\Rules\Min;
use DigiB\Validation\Rules\Numeric;
use DigiB\Validation\Rules\Required;
use DigiB\Validation\Rules\Str;

class ValidationServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->container->singleton(RuleRegistry::class, function () {
            $registry = new RuleRegistry();
            $registry->register(Required::class);
            $registry->register(Str::class);
            $registry->register(Numeric::class);
            $registry->register(Min::class);
            $registry->register(Max::class);
            return $registry;
        });

        $this->container->afterResolving(FormRequest::class, function (FormRequest $formRequest) {
            $formRequest->validate();
        });
    }

    public function run(): void
    {
        // No runtime hooks needed for validation layer.
    }
}
