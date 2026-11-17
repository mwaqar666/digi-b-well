<?php

namespace DigiB\Http;

use WP_REST_Request;

class Request
{
    public function __construct(private WP_REST_Request $wpRequest) {}

    public function getWpRequest(): WP_REST_Request
    {
        return $this->wpRequest;
    }

    /**
     * Get a parameter from the request (URL, Query, or Body).
     */
    public function input(string $key, $default = null)
    {
        $value = $this->wpRequest->get_param($key);

        return $value !== null ? $value : $default;
    }

    /**
     * Get all parameters.
     */
    public function all(): array
    {
        return $this->wpRequest->get_params();
    }

    /**
     * Get URL parameters.
     */
    public function urlParams(): array
    {
        return $this->wpRequest->get_url_params();
    }

    /**
     * Get header value by name.
     */
    public function header(string $name, $default = null)
    {
        $value = $this->wpRequest->get_header($name);

        return $value !== null ? $value : $default;
    }

    /**
     * Get uploaded file.
     */
    public function file(string $name)
    {
        $files = $this->wpRequest->get_file_params();

        return $files[$name] ?? null;
    }

    /**
     * Get the HTTP method.
     */
    public function method(): string
    {
        return $this->wpRequest->get_method();
    }
}
