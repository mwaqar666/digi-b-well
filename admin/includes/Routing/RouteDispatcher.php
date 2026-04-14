<?php

namespace DigiB\Routing;

use Throwable;
use Closure;
use WP_REST_Response;
use DigiB\Http\Request;
use DigiB\Http\Response;
use DigiB\Http\Exceptions\HttpException;
use Illuminate\Contracts\Container\Container;

class RouteDispatcher
{
    public function __construct(private Request $request, private Container $container) {}

    public function dispatch(array $handler, array $middlewares = []): WP_REST_Response
    {
        try {
            // Build the pipeline: Middleware1 → Middleware2 → ... → Controller
            $pipeline = $this->buildPipeline($handler, $middlewares);

            $response = $pipeline($this->request);

            return Response::success($response)->toWpResponse();
        } catch (HttpException $e) {
            return Response::error($e->getMessage(), $e->getStatusCode())->toWpResponse();
        } catch (Throwable $e) {
            if (defined("WP_DEBUG") && WP_DEBUG) {
                error_log("Digi-B Toolkit Controller Exception: " . $e->getMessage() . "\n" . $e->getTraceAsString());
            }

            return Response::error($e->getMessage())->toWpResponse();
        }
    }

    /**
     * Builds a nested closure pipeline.
     * Each middleware wraps the next, with the controller as the innermost layer.
     */
    private function buildPipeline(array $handler, array $middlewares): Closure
    {
        // The innermost layer — the actual controller call
        $controllerLayer = function (Request $request) use ($handler) {
            [$controller, $method] = $handler;
            $controller = $this->container->make($controller);

            return $this->container->call([$controller, $method], $request->all());
        };

        // Wrap each middleware around the $controllerLayer, from inside out
        return array_reduce(
            array_reverse($middlewares),
            function (Closure $next, string $middleware): Closure {
                return function (Request $request) use ($next, $middleware) {
                    return $this->container->make($middleware)->handle($request, $next);
                };
            },
            $controllerLayer
        );
    }
}
