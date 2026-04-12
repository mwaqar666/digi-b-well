<?php

namespace DigiB\Http\Exceptions;

class NotFoundException extends HttpException
{
    public function __construct(string $message = "Item not found.")
    {
        parent::__construct($message, 404);
    }
}
