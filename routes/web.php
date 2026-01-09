<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ContactController;

Route::get('/', function () {
    return Inertia::render('Home');
});

Route::get('/about', function () {
    return Inertia::render('About');
});

Route::get('/service', function () {
    return Inertia::render('Service');
});

Route::get('/test-api', function () {
    return Inertia::render('TestApi');
});

// ✅ Contact page via Controller
Route::get('/contact', [ContactController::class, 'index']);

// ✅ Contact form submit
Route::post('/contact', [ContactController::class, 'store']);


Route::put('/contact/{id}', [ContactController::class, 'edit']);

Route::delete('/contact/{id}', [ContactController::class, 'destroy']);

// require __DIR__.'/auth.php';
