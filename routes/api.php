<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AtencioneController;
use App\Http\Controllers\CitaController;
use App\Http\Controllers\MaterialeController;
use App\Http\Controllers\MedicamentoController;
use App\Http\Controllers\PacienteController;
use App\Http\Controllers\ProfileController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// Rutas públicas (si necesitas alguna pública, por ejemplo reporte que no requiera auth)
// Si quieres que el reporte sea protegido, mueve esta ruta dentro del grupo auth.
Route::get('/paciente/report', [PacienteController::class, 'report'])->name('paciente.report');

// Rutas que requieren autenticación por token (Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    // Ruta para obtener el usuario autenticado (opcional)
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Resources como endpoints RESTful pero optimizados para API (no incluyen create/edit)
    Route::apiResource('paciente', PacienteController::class);
    Route::apiResource('material', MaterialeController::class);
    Route::apiResource('medicamento', MedicamentoController::class);
    Route::apiResource('atencion', AtencioneController::class);
    Route::apiResource('cita', CitaController::class);

    // Endpoint para actualizar estado de cita (igual que en web.php)
    Route::put('/citas/{id}/estado', [CitaController::class, 'actualizarEstado'])
         ->name('citas.actualizarEstado');

    // Rutas de perfil (adaptadas para API)
    // Si tu ProfileController no tiene método "show" puedes usar el método 'edit' o devolver el user.
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
