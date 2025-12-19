<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;

// Admin
Route::get('/admin', [AdminController::class, 'index']);
Route::post('/admin/login', [AdminController::class, 'login']);
Route::get('/admin/services', [AdminController::class, 'getServices']);
Route::post('/admin/logout', [AdminController::class, 'logout']);
Route::post('/admin/services/store', [AdminController::class, 'storeService']);
Route::put('/admin/services/{id}', [AdminController::class, 'updateService']);
Route::delete('/admin/services/{id}', [AdminController::class, 'deleteService']);
Route::get('/admin/report', [AdminController::class, 'getReport']);
Route::get('/admin/report/export', [AdminController::class, 'exportReport']);
Route::get('/admin/staff', [AdminController::class, 'getStaff']);
Route::post('/admin/staff/store', [AdminController::class, 'storeStaff']);
Route::put('/admin/staff/{id}', [AdminController::class, 'updateStaff']);
Route::delete('/admin/staff/{id}', [AdminController::class, 'deleteStaff']);

// Petugas Dashboard - specific route first
Route::get('/petugas', function () {
    return view('petugas');
});

// Customer App - default
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '^(?!petugas).*$');


