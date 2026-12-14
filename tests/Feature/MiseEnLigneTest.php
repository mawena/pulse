<?php

namespace Tests\Feature;

use Tests\TestCase;

class MiseEnLigneTest extends TestCase
{
    public function test_pages_de_la_spa_repondent_200_et_noindex(): void
    {
        foreach (['/', '/login', '/jobs', '/audit-logs'] as $url) {
            $this->get($url)->assertOk()->assertSee('noindex, nofollow', false);
        }
    }

    public function test_adresse_inconnue_donne_une_vraie_404(): void
    {
        foreach (['/xyz', '/.env', '/.git/config', '/storage/logs/laravel.log', '/api/nope'] as $url) {
            $this->get($url)->assertNotFound();
        }
        $this->get('/xyz')->assertSee('Page introuvable');
    }
}
