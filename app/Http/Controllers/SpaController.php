<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

/**
 * Sert l'application Vue (SPA). Seules les adresses connues de vue-router répondent 200 ;
 * le reste reçoit une vraie 404 (resources/views/errors/404.blade.php).
 */
class SpaController extends Controller
{
    /** Adresses gérées par vue-router (resources/js/router). */
    private const ROUTES = '#^(|login|change-password|processes|services|system-services|jobs|users|roles|audit-logs)$#';

    public function __invoke(Request $request, string $any = '')
    {
        abort_unless(preg_match(self::ROUTES, trim($any, '/')) === 1, 404);

        return view('app');
    }
}
