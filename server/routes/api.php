<?php

use App\Http\Controllers\API\ContactController;
use App\Http\Controllers\API\QuoteController;
use App\Http\Controllers\API\NewsletterController;
use App\Http\Controllers\API\ServiceController;
use App\Http\Controllers\API\BlogController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public API Routes
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{id}', [ServiceController::class, 'show']);

Route::post('/contact', [ContactController::class, 'store']);
Route::post('/quote', [QuoteController::class, 'store']);
Route::post('/newsletter', [NewsletterController::class, 'store']);

// Public Blog Routes
Route::get('/blogs', [BlogController::class, 'index']);
Route::get('/blogs/categories', [BlogController::class, 'categories']);
Route::get('/blogs/{slugOrId}', [BlogController::class, 'show']);

// Admin Routes
Route::prefix('admin')->group(function () {
    // Login (no auth required)
    Route::post('/login', [\App\Http\Controllers\Admin\AuthController::class, 'login']);

    // Protected admin routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [\App\Http\Controllers\Admin\AuthController::class, 'logout']);
        Route::get('/me', [\App\Http\Controllers\Admin\AuthController::class, 'me']);

        // Dashboard stats
        Route::get('/stats', [\App\Http\Controllers\Admin\EnquiryController::class, 'stats']);

        // Enquiry management
        Route::get('/enquiries/contacts', [\App\Http\Controllers\Admin\EnquiryController::class, 'contacts']);
        Route::get('/enquiries/quotes', [\App\Http\Controllers\Admin\EnquiryController::class, 'quotes']);
        Route::patch('/enquiries/{type}/{id}/status', [\App\Http\Controllers\Admin\EnquiryController::class, 'updateStatus']);
        Route::post('/enquiries/{type}/{id}/comments', [\App\Http\Controllers\Admin\EnquiryController::class, 'addComment']);
        Route::delete('/enquiries/{type}/{id}', [\App\Http\Controllers\Admin\EnquiryController::class, 'delete']);

        // Blog management
        Route::apiResource('blogs', \App\Http\Controllers\Admin\BlogController::class);
        Route::post('/blogs/{id}/publish', [\App\Http\Controllers\Admin\BlogController::class, 'publish']);
        Route::post('/blogs/{id}/unpublish', [\App\Http\Controllers\Admin\BlogController::class, 'unpublish']);

        // User management (Super admin only)
        Route::apiResource('users', \App\Http\Controllers\Admin\UserController::class);
    });
});

// Protected Routes (for admin/dashboard)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::apiResource('contacts', ContactController::class)->except(['store']);
    Route::apiResource('quotes', QuoteController::class)->except(['store']);
    Route::apiResource('newsletter-subscriptions', NewsletterController::class)->except(['store']);
});
