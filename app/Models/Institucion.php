<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Institucion extends Model
{
    protected $table = 'intitucion';
    protected $primaryKey = 'id_institucion';
    public $timestamps = false;
}
