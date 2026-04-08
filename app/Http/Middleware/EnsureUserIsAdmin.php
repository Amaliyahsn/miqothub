<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (auth()->check() && auth()->user()->role === 'admin') {
            return $next($request);
        }

        // Lempar ke halaman error 403 (Forbidden) jika bukan admin
        abort(403, 'Akses ditolak. Anda bukan Admin.');
    }
}
