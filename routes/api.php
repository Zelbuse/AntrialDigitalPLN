<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\QueueController;
use App\Http\Controllers\Api\LoketController;
use App\Http\Controllers\Api\StaffAuthController;
use App\Http\Controllers\AdminController;

// ========== PUBLIC ROUTES ==========
Route::get('/services', [ServiceController::class, 'index']); // Gunakan ServiceController
Route::get('/services/loket/{loket}', [ServiceController::class, 'getByLoket']);
Route::post('/staff/login', [StaffAuthController::class, 'login']);

// Queue Customer
Route::post('/queue', [QueueController::class, 'store']);
Route::get('/queue/{queueNumber}', [QueueController::class, 'show']);
Route::post('/queue/{queueNumber}/review', [QueueController::class, 'submitReview']);

// Loket API (Public check)
Route::get('/loket/{loket}/waiting', [QueueController::class, 'getWaitingQueues']);
Route::get('/loket/{loket}/current', [QueueController::class, 'getCurrentQueue']);
Route::get('/loket/{loket}/stats', [QueueController::class, 'getStats']);

// ========== ADMIN LOGIN ==========
Route::post('/admin/login', [AdminController::class, 'login']);

// ========== PROTECTED ROUTES (ADMIN & STAFF) ==========
// Gunakan middleware 'auth:sanctum' atau 'web' sesuai config Anda
Route::middleware(['auth:sanctum'])->group(function () {
    
    Route::post('/admin/logout', [AdminController::class, 'logout']);

    // ADMIN - SERVICE MANAGEMENT
    Route::prefix('admin/services')->group(function () {
        Route::post('/', [AdminController::class, 'storeService']); 
        Route::put('/{id}', [AdminController::class, 'updateService']); 
        Route::delete('/{id}', [AdminController::class, 'deleteService']);
    });
    
    // ADMIN - STAFF MANAGEMENT
    Route::prefix('admin/staff')->group(function () {
        Route::get('/', [AdminController::class, 'getStaff']); 
        Route::post('/', [AdminController::class, 'storeStaff']);
        Route::put('/{id}', [AdminController::class, 'updateStaff']); 
        Route::delete('/{id}', [AdminController::class, 'deleteStaff']);
    });
    
    // ADMIN - REPORTING
    Route::get('/admin/report', [AdminController::class, 'getReport']); 
    Route::get('/admin/report/export', [AdminController::class, 'exportReport']);

    // LOKET / STAFF MANAGEMENT
    Route::prefix('loket')->group(function () {
        Route::get('{loket}/queues', [LoketController::class, 'getQueues']);
        Route::get('{loket}/waiting', [LoketController::class, 'getWaitingQueues']);
        Route::get('{loket}/current', [LoketController::class, 'getCurrentQueue']);
        Route::post('{loket}/call-next', [LoketController::class, 'callNext']);
        Route::get('{loket}/stats', [LoketController::class, 'getStats']);
    });

    Route::put('queue/{id}/complete', [LoketController::class, 'completeQueue']);
    Route::put('queue/{id}/cancel', [LoketController::class, 'cancelQueue']);
});