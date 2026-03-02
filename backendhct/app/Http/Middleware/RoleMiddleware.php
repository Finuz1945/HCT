<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, $role)
    {
        $user = $request->user();

        // ✅ Debug log (opsional, bisa dihapus nanti)
        Log::info('RoleMiddleware Check', [
            'user_id' => $user?->id,
            'user_role' => $user?->role,
            'required_role' => $role,
        ]);

        if (!$user) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        // ✅ Case-insensitive comparison
        if (strcasecmp($user->role, $role) !== 0) {
            return response()->json([
                'message' => 'Forbidden. Your role is: ' . $user->role . ', required: ' . $role
            ], 403);
        }

        return $next($request);
    }
}