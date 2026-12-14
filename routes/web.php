<?php

use App\Http\Controllers\PortierController;
use App\Http\Controllers\SpaController;
use Illuminate\Support\Facades\Route;

// Connexion via Portier (OpenID Connect), 404 si PORTIER_ACTIF=false.
// Avant la route attrape-tout de la SPA.
Route::get('auth/portier', [PortierController::class, 'depart'])->name('portier.depart');
Route::get('auth/portier/retour', [PortierController::class, 'retour'])->name('portier.retour');

// SPA Vue 3 : toutes les routes non-API sont gérées par vue-router.
// La route nommée `login` évite un 500 (Route [login] not defined) quand un
// client non authentifié sans header JSON tape une route protégée.
Route::get('/login', SpaController::class)->name('login');
Route::get('/{any?}', SpaController::class)->where('any', '^(?!api/).*');
