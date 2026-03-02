<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\LogoController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\AuthorController;
use App\Http\Controllers\Api\SocialController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\TagController;

// 🔓 Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/logo', [LogoController::class, 'show']);
Route::get('/social', [SocialController::class, 'index']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);
Route::get('/tags', [TagController::class, 'index']);
Route::get('/tags/{slug}', [TagController::class, 'show']);
Route::get('/categories', [CategoryController::class, 'getCategories']);

// 🔐 Protected Routes (require token)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // NEWS MANAGEMENT - Get ALL news (draft + published)
    Route::get('/news-all', [NewsController::class, 'allNews']); // Changed from /news/all to /news-all
    
    // Author CRUD
    Route::get('/authors', [AuthorController::class, 'index']);
    Route::post('/authors', [AuthorController::class, 'store']);
    Route::put('/authors/{id}', [AuthorController::class, 'update']);
    Route::delete('/authors/{id}', [AuthorController::class, 'destroy']);
    
    // Category CRUD (Create, Update, Delete - hanya untuk authenticated users)
    Route::post('/categories', [CategoryController::class, 'createCategory']);
    Route::put('/categories/{id}', [CategoryController::class, 'updateCategory']);
    Route::delete('/categories/{id}', [CategoryController::class, 'destroyCategory']);
    
    Route::post('/logo', [LogoController::class, 'update']);
    
    // SOCIAL
    Route::post('/social', [SocialController::class, 'store']);
    Route::put('/social/{id}', [SocialController::class, 'update']);

    // News CRUD
    Route::post('/news', [NewsController::class, 'store']);
    Route::put('/news/{id}', [NewsController::class, 'update']);
    Route::delete('/news/{id}', [NewsController::class, 'destroy']);
});