<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InstitucionController;

Route::get('/institucion', [InstitucionController::class, 'index']);
Route::get('/instituciones', [InstitucionController::class, 'index']);

