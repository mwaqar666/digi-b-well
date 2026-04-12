<?php

namespace DigiB\Contracts;

use Illuminate\Contracts\Container\Container;

abstract class ServiceProvider
{
    public function __construct(protected Container $container) {}

    /**
     * Register services into the DI container.
     *
     * @return void
     */
    abstract public function register(): void;

    /**
     * Bootstrap and initialize the service.
     *
     * @return void
     */
    abstract public function run(): void;
}
