<?php

namespace DigiB\Routing;

use Illuminate\Container\Container;

class Router
{
    private static ?RouteRegistrar $registrar = null;

    private static function getRegistrar(): RouteRegistrar
    {
        if (self::$registrar === null) {
            self::$registrar = Container::getInstance()->make(RouteRegistrar::class);
        }

        return self::$registrar;
    }

    public static function get(string $path, array $handler): void
    {
        self::getRegistrar()->get($path, $handler);
    }

    public static function post(string $path, array $handler): void
    {
        self::getRegistrar()->post($path, $handler);
    }

    public static function put(string $path, array $handler): void
    {
        self::getRegistrar()->put($path, $handler);
    }

    public static function delete(string $path, array $handler): void
    {
        self::getRegistrar()->delete($path, $handler);
    }

    public static function group(string $prefix, callable $callback): void
    {
        self::getRegistrar()->group($prefix, $callback);
    }

    public static function middleware(array $middlewares, callable $callback): void
    {
        self::getRegistrar()->middleware($middlewares, $callback);
    }
}
