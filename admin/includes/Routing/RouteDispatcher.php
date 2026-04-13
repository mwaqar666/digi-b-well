<?php

namespace DigiB\Routing;

use Closure;
use Illuminate\Container\Container;
use DigiB\Http\Request;
use DigiB\Http\Response;
use DigiB\Http\Middleware;
use DigiB\Http\Exceptions\HttpException;
use Throwable;
use WP_REST_Response;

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
        $controllerCall = function (Request $request) use ($handler) {
            return $this->container->call($handler, $request->all());
        };

        // Wrap each middleware around the $controllerCall, from inside out
        return array_reduce(
            array_reverse($middlewares),
            function (Closure $next, string $middlewareClass): Closure {
                return function (Request $request) use ($next, $middlewareClass): mixed {
                    /** @var Middleware $middleware */
                    $middleware = $this->container->make($middlewareClass);

                    return $middleware->handle($request, $next);
                };
            },
            $controllerCall
        );
    }
}
