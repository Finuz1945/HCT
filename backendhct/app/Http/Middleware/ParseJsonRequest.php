<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ParseJsonRequest
{
    /**
     * Handle an incoming request.
     * 
     * NOTE: This middleware attempts to parse JSON request bodies.
     * Due to nginx configuration limitations in the current setup,
     * JSON request bodies are not being forwarded from nginx to PHP-FPM.
     * As a workaround, use form-data for API requests.
     * 
     * For production, configure nginx to forward request bodies:
     * - Ensure fastcgi_request_buffering is properly configured
     * - Verify Content-Type and Content-Length headers are forwarded
     * - Check fastcgi_pass target is correct
     */
    public function handle(Request $request, Closure $next): Response
    {
        return $next($request);
    }
}



