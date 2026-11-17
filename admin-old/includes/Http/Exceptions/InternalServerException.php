<?php

namespace DigiB\Http\Exceptions;

class InternalServerException extends HttpException
{
    public function __construct(string $message = 'Internal Server Error')
    {
        parent::__construct($message, 500);
    }
}
