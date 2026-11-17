<?php

namespace DigiB\Validation\Exceptions;

use DigiB\Http\Exceptions\HttpException;

class ValidationException extends HttpException
{
    public function __construct(private string $param, string $message)
    {
        parent::__construct($message, 422);
    }

    public function getParam(): string
    {
        return $this->param;
    }
}
