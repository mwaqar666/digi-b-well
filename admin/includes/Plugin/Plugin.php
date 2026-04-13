<?php

namespace DigiB\Plugin;

use DigiB\Contracts\ServiceProvider;
use Illuminate\Container\Container;
use Illuminate\Contracts\Container\Container as ContainerContract;

class Plugin
{
    /**
     * @var ServiceProvider[]
     */
    private array $providers = [];

    /**
     * @var Plugin|null
     */
    private static ?Plugin $instance = null;

    /**
     * @param ServiceProvider[] $providers
     */
    public function __construct(array $providers)
    {
        $this->providers = $providers;
    }

    /**
     * Initialize and boot the plugin via Dependency Injection.
     */
    public static function init(): Plugin|null
    {
        if (null !== self::$instance) {
            return self::$instance;
        }

        try {
            $container = new Container();
            Container::setInstance($container);

            $container->instance(ContainerContract::class, $container);

            $providerClasses = [
                \DigiB\Database\DatabaseServiceProvider::class,
                \DigiB\Http\HttpServiceProvider::class,
                \DigiB\Routing\RouteServiceProvider::class,
                \DigiB\Validation\ValidationServiceProvider::class,
            ];

            if (class_exists("WP_CLI")) {
                $providerClasses[] = \DigiB\CLI\CLIServiceProvider::class;
            }

            if (is_admin()) {
                $providerClasses[] = \DigiB\Plugin\PluginServiceProvider::class;
            }

            $container->singleton(self::class, function ($container) use ($providerClasses) {
                $providers = array_map(function ($providerClass) use ($container) {
                    $provider = $container->make($providerClass);
                    $provider->register();
                    return $provider;
                }, $providerClasses);

                return new self($providers);
            });

            self::$instance = $container->make(self::class);

            self::$instance->run();

            return self::$instance;
        } catch (\Exception $e) {
            if (defined("WP_DEBUG") && WP_DEBUG) {
                error_log("Digi-B Toolkit Initialization Error: " . $e->getMessage());
            }
        }

        return null;
    }

    /**
     * Boot the plugin
     */
    public function run(): void
    {
        foreach ($this->providers as $provider) {
            $provider->run();
        }
    }
}
