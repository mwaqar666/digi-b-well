<?php

namespace DigiB\Http\Middlewares;

use Closure;
use DigiB\Http\Exceptions\UnauthorizedException;
use DigiB\Http\Middleware;
use DigiB\Http\Request;

class AdminMiddleware implements Middleware
{
    public function handle(Request $request, Closure $next): mixed
    {
        if (current_user_can('manage_options')) {
            return $next($request);
        }

        throw new UnauthorizedException;
    }
}
