<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InstitucionController extends Controller
{
    public function index()
    {
        // Trae todos los registros de la tabla "institucion"
        $instituciones = DB::table('institucion')->get();
        return response()->json($instituciones);
    }
}
