<?php

namespace DigiB\Contracts;

use Illuminate\Contracts\Container\Container;

abstract class ServiceProvider
{
    public function __construct(protected Container $container) {}

    /**
     * Register services into the DI container.
     */
    abstract public function register(): void;

    /**
     * Bootstrap and initialize the service.
     */
    abstract public function run(): void;
}
