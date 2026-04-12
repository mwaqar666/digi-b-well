<?php

namespace DigiB\Validation;

use DigiB\Contracts\ServiceProvider;

class ValidationServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->container->singleton(ValidationService::class);

        $this->container->afterResolving(FormRequest::class, function (FormRequest $formRequest) {
            $formRequest->validate();
        });
    }

    public function run(): void
    {
        // No runtime hooks needed for validation layer.
    }
}