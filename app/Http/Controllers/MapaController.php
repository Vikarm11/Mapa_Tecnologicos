<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB; // <- Importar DB

class MapaController extends Controller
{
    public function index()
    {
        $instituciones = DB::table('institucion')->get();
        return view('welcome', compact('instituciones')); // Pasa los datos a la vista
    }
}
