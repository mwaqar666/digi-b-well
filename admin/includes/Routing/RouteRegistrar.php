<?php

namespace DigiB\Routing;

class RouteRegistrar
{
    private string $namespace = "digib/v1";
    private string $currentPrefix = "";
    private array $routes = [];

    public function get(string $path, array $handler, ?callable $permission = null): void
    {
        $this->addRoute(\WP_REST_Server::READABLE, $path, $handler, $permission);
    }

    public function post(string $path, array $handler, ?callable $permission = null): void
    {
        $this->addRoute(\WP_REST_Server::CREATABLE, $path, $handler, $permission);
    }

    public function put(string $path, array $handler, ?callable $permission = null): void
    {
        $this->addRoute(\WP_REST_Server::EDITABLE, $path, $handler, $permission);
    }

    public function delete(string $path, array $handler, ?callable $permission = null): void
    {
        $this->addRoute(\WP_REST_Server::DELETABLE, $path, $handler, $permission);
    }

    public function group(string $prefix, callable $callback): void
    {
        $previous = $this->currentPrefix;
        $this->currentPrefix = $this->joinPath($previous, $prefix);

        $callback();

        $this->currentPrefix = $previous;
    }

    public function registerRoutes(): void
    {
        $grouped = [];

        foreach ($this->routes as [$method, $wpPath, $handler, $permission]) {
            $grouped[$wpPath][] = [
                "methods"             => $method,
                "callback"            => $this->buildCallback($handler),
                "permission_callback" => $permission ?? fn() => $this->defaultPermission(),
            ];
        }

        foreach ($grouped as $wpPath => $routeArgs) {
            register_rest_route($this->namespace, "/" . $wpPath, $routeArgs);
        }

        $this->routes = [];
    }

    public function defaultPermission(): bool
    {
        return current_user_can("manage_options");
    }

    private function buildCallback(array $handler): callable
    {
        [$controllerClass, $method] = $handler;

        return function (\WP_REST_Request $wpRequest) use ($controllerClass, $method) {
            $container = \Illuminate\Container\Container::getInstance();
            $dispatcher = $container->make(RouteDispatcher::class, ['wpRequest' => $wpRequest]);

            return $dispatcher->dispatch($controllerClass, $method);
        };
    }

    private function addRoute(string $method, string $path, array $handler, ?callable $permission): void
    {
        $fullPath = $this->joinPath($this->currentPrefix, $path);
        $this->routes[] = [$method, $this->convertPath($fullPath), $handler, $permission];
    }

    private function joinPath(string $base, string $segment): string
    {
        $base    = trim($base, "/");
        $segment = trim($segment, "/");

        return $base === "" ? $segment : "{$base}/{$segment}";
    }

    private function convertPath(string $path): string
    {
        return preg_replace_callback('/\{(\w+)\}/', function (array $matches) {
            $name = $matches[1];

            $pattern = match (true) {
                $name === "id", str_ends_with($name, "_id") => "[\d]+",
                str_ends_with($name, "_slug"), $name === "slug" => "[a-z0-9-]+",
                default => "[^/]+",
            };

            return "(?P<{$name}>{$pattern})";
        }, $path);
    }
}
