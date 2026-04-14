<?php

namespace DigiB\Routing;

use WP_REST_Server;
use WP_REST_Request;
use Illuminate\Contracts\Container\Container;

class RouteRegistrar
{
    private string $namespace = "digib";
    private string $currentPrefix = "";
    private array $currentMiddlewares = [];
    private array $routes = [];

    public function __construct(private Container $container) {}

    public function get(string $path, array $handler): void
    {
        $this->addRoute(WP_REST_Server::READABLE, $path, $handler);
    }

    public function post(string $path, array $handler): void
    {
        $this->addRoute(WP_REST_Server::CREATABLE, $path, $handler);
    }

    public function put(string $path, array $handler): void
    {
        $this->addRoute(WP_REST_Server::EDITABLE, $path, $handler);
    }

    public function delete(string $path, array $handler): void
    {
        $this->addRoute(WP_REST_Server::DELETABLE, $path, $handler);
    }

    public function group(string $prefix, callable $callback): void
    {
        $previous = $this->currentPrefix;
        $this->currentPrefix = $this->joinPath($previous, $prefix);

        $callback();

        $this->currentPrefix = $previous;
    }

    public function middleware(array $middlewares, callable $callback): void
    {
        $previous = $this->currentMiddlewares;
        $this->currentMiddlewares = array_merge($previous, $middlewares);

        $callback();

        $this->currentMiddlewares = $previous;
    }

    public function registerRoutes(): void
    {
        $grouped = [];

        foreach ($this->routes as [$method, $wpPath, $handler, $middlewares]) {
            $grouped[$wpPath][] = [
                "methods"             => $method,
                "callback"            => $this->buildCallback($handler, $middlewares),
                "permission_callback" => fn() => true,
            ];
        }

        foreach ($grouped as $wpPath => $routeArgs) {
            register_rest_route($this->namespace, "/" . $wpPath, $routeArgs);
        }

        $this->routes = [];
    }

    private function buildCallback(array $handler, array $middlewares): callable
    {
        return function (WP_REST_Request $wpRequest) use ($handler, $middlewares) {
            $this->container->instance(WP_REST_Request::class, $wpRequest);

            $dispatcher = $this->container->make(RouteDispatcher::class);

            return $dispatcher->dispatch($handler, $middlewares);
        };
    }

    private function addRoute(string $method, string $path, array $handler): void
    {
        $fullPath = $this->joinPath($this->currentPrefix, $path);
        $this->routes[] = [$method, $this->convertPath($fullPath), $handler, $this->currentMiddlewares];
    }

    private function joinPath(string $base, string $segment): string
    {
        $base    = trim($base, "/");
        $segment = trim($segment, "/");

        return $base === "" ? $segment : "{$base}/{$segment}";
    }

    private function convertPath(string $path): string
    {
        return preg_replace("/\{(\w+)\}/", "(?P<$1>[^/]+)", $path);
    }
}
