<?php

use App\Http\Controllers\MapaController;

use Illuminate\Support\Facades\Route;
Route::get('/', [MapaController::class, 'index'])->name('index');
Route::get('/', [MapaController::class, 'index']);
// Ruta para la API que devuelve los datos en JSON
Route::get('/api/instituciones', [MapaController::class, 'getInstituciones']);

