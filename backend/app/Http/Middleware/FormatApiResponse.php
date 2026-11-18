<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class FormatApiResponse
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (! $response instanceof JsonResponse) {
            dd($response);
        }

        // dd($response);

        // 1. Handle uncaught exceptions attached to the response by Laravel"s Kernel
        if ($response->exception instanceof Throwable) {
            return $this->formatException($response);
        }

        // 2. Handle normal successful JSON responses
        $payload = $response->getData(true);

        // 3. If the payload is already formatted, return it as-is
        if (is_array($payload) && array_key_exists("data", $payload) && array_key_exists("error", $payload)) {
            return $response;
        }

        return $response->setData([
            "data" => $payload,
            "error" => null,
        ]);
    }

    protected function formatException(JsonResponse $response): JsonResponse
    {
        $exception = $response->exception;

        $statusCode = match (true) {
            $exception instanceof ValidationException => 422,
            $exception instanceof AuthenticationException => 401,
            $exception instanceof AuthorizationException => 403,
            $exception instanceof ModelNotFoundException => 404,
            $exception instanceof HttpExceptionInterface => $exception->getStatusCode(),
            default => 500,
        };

        $isDebug = config("app.debug");
        $isServerError = $statusCode >= 500;

        $error = [
            "type" => ($isServerError && ! $isDebug) ? "ServerError" : class_basename($exception),
            "message" => ($isServerError && ! $isDebug) ? "Internal Server Error" : $exception->getMessage(),
        ];

        if ($exception instanceof ValidationException) {
            $error["details"] = $exception->errors();
        }

        if ($isDebug) {
            $error["debug"] = $exception->getTrace();
        }

        return $response->setData([
            "data" => null,
            "error" => $error,
        ]);
    }
}
