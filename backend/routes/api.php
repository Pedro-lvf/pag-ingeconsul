<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

// Public Auth routes
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/verify', [AuthController::class, 'verify']);

// Protected routes (Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    
    // Academic Module
    Route::apiResource('courses', App\Http\Controllers\Api\CourseController::class);

    // Knowledge Center (Blog)
    Route::apiResource('blog-categories', App\Http\Controllers\Api\BlogCategoryController::class);
    Route::apiResource('blog-posts', App\Http\Controllers\Api\BlogPostController::class);
    
    // Inquiries (Admin)
    Route::get('inquiries', [App\Http\Controllers\Api\InquiryController::class, 'index']);
    Route::get('inquiries/{inquiry}', [App\Http\Controllers\Api\InquiryController::class, 'show']);
    Route::delete('inquiries/{inquiry}', [App\Http\Controllers\Api\InquiryController::class, 'destroy']);
});

// Rutas Públicas de Formularios
Route::post('inquiries', [App\Http\Controllers\Api\InquiryController::class, 'store']);
