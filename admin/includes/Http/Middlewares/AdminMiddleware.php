<?php

namespace DigiB\Http\Middlewares;

use Closure;
use DigiB\Http\Middleware;
use DigiB\Http\Request;
use DigiB\Http\Exceptions\HttpException;

class AdminMiddleware implements Middleware
{
    public function handle(Request $request, Closure $next): mixed
    {
        if (current_user_can("manage_options")) return $next($request);

        throw new HttpException("You do not have permission to perform this action.", 403);
    }
}
