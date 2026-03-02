<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'HCT Backend API is running',
        'version' => '1.0.0',
        'status' => 'success',
        'api_endpoints' => [
            'register' => 'POST /api/register',
            'login' => 'POST /api/login',
            'logout' => 'POST /api/logout (requires auth)',
        ],
    ]);
});

Route::fallback(function () {
    return response()->json([
        'message' => 'Endpoint not found',
        'status' => 'error',
    ], 404);
});