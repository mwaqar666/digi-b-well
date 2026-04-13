<?php

namespace DigiB\Http;

use Closure;

interface Middleware
{
    /**
     * Handle the incoming request.
     *
     * @param Request $request
     * @param Closure $next  Call this to pass the request to the next middleware / controller.
     * @return mixed
     */
    public function handle(Request $request, Closure $next): mixed;
}
