<?php

namespace DigiB\Http\Exceptions;

use Exception;

class HttpException extends Exception
{
    public function __construct(string $message, private int $statusCode)
    {
        parent::__construct($message, $statusCode);
    }

    public function getStatusCode(): int
    {
        return $this->statusCode;
    }
}
