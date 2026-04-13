<?php

namespace DigiB\Http;

class Response
{
    private function __construct(
        private bool $success,
        private string $message,
        private mixed $data,
        private int $statusCode
    ) {}

    public static function success(mixed $data, string $message = "Success"): self
    {
        return new self(true, $message, $data, 200);
    }

    public static function error(string $message, int $statusCode = 500): self
    {
        return new self(false, $message, null, $statusCode);
    }

    public function toWpResponse(): \WP_REST_Response
    {
        $response = new \WP_REST_Response([
            "success" => $this->success,
            "message" => $this->message,
            "data"    => $this->data,
        ]);

        $response->set_status($this->statusCode);

        return $response;
    }
}
