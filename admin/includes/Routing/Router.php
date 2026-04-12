<?php

namespace DigiB\Routing;

use Illuminate\Container\Container;

class Router
{
    private static ?RouteRegistrar $registrar = null;

    /**
     * Get the RouteRegistrar instance from the container.
     */
    private static function getRegistrar(): RouteRegistrar
    {
        if (null === self::$registrar) {
            self::$registrar = Container::getInstance()->make(RouteRegistrar::class);
        }

        return self::$registrar;
    }

    public static function get(string $path, array $handler, ?callable $permission = null): void
    {
        self::getRegistrar()->get($path, $handler, $permission);
    }

    public static function post(string $path, array $handler, ?callable $permission = null): void
    {
        self::getRegistrar()->post($path, $handler, $permission);
    }

    public static function put(string $path, array $handler, ?callable $permission = null): void
    {
        self::getRegistrar()->put($path, $handler, $permission);
    }

    public static function delete(string $path, array $handler, ?callable $permission = null): void
    {
        self::getRegistrar()->delete($path, $handler, $permission);
    }

    public static function group(string $prefix, callable $callback): void
    {
        self::getRegistrar()->group($prefix, $callback);
    }
}
