<?php

namespace DigiB\Routing;

use Illuminate\Container\Container;
use DigiB\Http\Request;
use DigiB\Http\Exceptions\HttpException;

class RouteDispatcher
{
    public function __construct(private Request $request, private Container $container) {}

    public function dispatch(string $controllerClass, string $method)
    {
        try {
            $response = $this->container->call([$controllerClass, $method], $this->request->all());

            return $this->formatResponse(true, 'Success', $response);
        } catch (HttpException $e) {
            return $this->formatResponse(false, $e->getMessage(), null, $e->getStatusCode());
        } catch (\Throwable $e) {
            if (defined("WP_DEBUG") && WP_DEBUG) {
                error_log("Digi-B Toolkit Controller Exception: " . $e->getMessage() . "\n" . $e->getTraceAsString());
            }

            return $this->formatResponse(false, $e->getMessage(), null, 500);
        }
    }

    /**
     * Standardizes all responses to { success: boolean, message: string, data: mixed }.
     */
    private function formatResponse(bool $success, string $message, $data = null, int $status = 200): \WP_REST_Response
    {
        $response = new \WP_REST_Response([
            'success' => $success,
            'message' => $message,
            'data'    => $data,
        ]);

        $response->set_status($status);

        return $response;
    }
}
