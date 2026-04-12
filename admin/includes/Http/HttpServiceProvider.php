<?php

namespace DigiB\Http;

use DigiB\Contracts\ServiceProvider;

class HttpServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->container->singleton(Request::class, function ($container, array $parameters) {
            return new Request($parameters["wpRequest"]);
        });
    }

    public function run(): void
    {
        // No startup hooks required for HTTP utilities.
    }
}
