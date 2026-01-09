<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactController;

// ✅ Contact page via Controller
Route::get('/contacts', [ContactController::class, 'indexApi']);

// ✅ Contact form submit
Route::post('/contacts', [ContactController::class, 'storeApi']);


Route::put('/contacts/{id}', [ContactController::class, 'editApi']);

Route::delete('/contacts/{id}', [ContactController::class, 'destroyApi']);

