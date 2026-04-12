<?php

namespace DigiB\Routing;

use DigiB\Http\Request;
use DigiB\Contracts\ServiceProvider;

class RouteServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->container->singleton(RouteRegistrar::class);

        $this->container->singleton(RouteDispatcher::class, function ($container, array $parameters) {
            $request = $container->make(Request::class, $parameters);

            return new RouteDispatcher($request, $container);
        });
    }

    public function run(): void
    {
        add_action("rest_api_init", function () {
            $this->loadRoutes();
        });
    }

    /**
     * Load the application route definitions file.
     * Called inside rest_api_init — the correct time to register WP REST routes.
     */
    public function loadRoutes(): void
    {
        require_once plugin_dir_path(__FILE__) . "../../routes/api.php";

        $this->container->make(RouteRegistrar::class)->registerRoutes();
    }
}
