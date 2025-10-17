<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('institucion', function (Blueprint $table) {
            $table->increments('id_institucion');
            $table->string('nombre_institucion', 255);
            $table->string('registro_otorgado', 150)->nullable();
            $table->enum('status_institucion', ['vigente', 'expirado', 'porexpirar'])->default('vigente');
            $table->decimal('latitud_institucion', 10, 6)->nullable();
            $table->decimal('longitud_institucion', 10, 6)->nullable();
            $table->string('estado_institucion', 100)->nullable();
            $table->string('ciudad_institucion', 100)->nullable();
            $table->string('lenguaje_imparte', 50)->default('ingles');
            $table->string('url1_institucion', 255)->nullable();
            $table->timestamps(); // Opcional, agrega created_at y updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('institucion');
    }
};
