# Journal des modifications

Toutes les modifications notables de ce projet sont consignées dans ce fichier.

Le format s'appuie sur [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)
et le projet suit le [versionnage sémantique](https://semver.org/lang/fr/).

## [Non publié]

## [0.3.0] - 2026-12-14

### Ajouté

- **Vraie 404** : seules les adresses de vue-router répondent 200 (`SpaController`) ; le reste
  (`/.env`, `/.git/config`, `/api/inconnu`…) reçoit une 404, avec une page d'erreur soignée aux
  jetons Graphite (404, 419, 429, 500, 503) et une page statique `public/erreur.html` quand
  PHP-FPM est indisponible.
- **Application privée** : `robots.txt` en `Disallow: /`, `noindex`, description et balises Open
  Graph / Twitter Card (image 1200 x 630) pour l'aperçu du lien de connexion.
- **Favicon complet** : SVG, ICO réel, apple-touch-icon, icônes 192/512 et `manifest.webmanifest`.
- **Sauvegarde MySQL quotidienne** vers la Storage Box (`deploy/pulse-sauvegarde`, timer systemd,
  30 jours conservés) avec essai de restauration (`pulse-sauvegarde --essai`).
- Configuration nginx de référence (`deploy/nginx/pulse.mawena.cloud.conf`, copie de la
  production) : HSTS, CSP (WebSocket Reverb autorisé), `nosniff`, anti-iframe, fichiers cachés en
  404, gzip, cache long des assets.

### Modifié

- Une adresse inconnue ne renvoie plus la page de l'application avec un code 200.

## [0.2.0] - 2026-12-09

### Modifié

- Interface à la charte Graphite : thème clair et sombre (selon le système), gris neutres,
  couleur réservée aux états, boutons principaux en aplat et secondaires en contour,
  graphiques et jauges harmonisés, nouveau logo.
- Icônes Lucide à la place de Material Design Icons (`@mdi/font` retiré).
- Polices Inter et JetBrains Mono ; Space Grotesk retirée.

### Corrigé

- Axe du graphique réseau : « undefined/s » pour les débits inférieurs à 1 octet/s.

## [0.1.0] - 2026-11-17

### Ajouté

- Connexion facultative via Portier (OpenID Connect : code + PKCE S256, state, nonce,
  jeton d'identité RS256 vérifié par JWKS) : bouton « Se connecter via Portier » sur `/login`
  pour les comptes existants, en plus du mot de passe. Désactivée par défaut
  (`PORTIER_ACTIF=false`, routes en 404). Pas d'inscription via Portier : Pulse n'a pas
  d'inscription publique. Voir `docs/portier.md`.
- `ROADMAP.md`.

## [0.0.1] - 2026-11-04

### Modifié

- README propre au projet à la place du README par défaut de Laravel.

[Non publié]: https://github.com/mawena/pulse/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/mawena/pulse/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/mawena/pulse/compare/v0.0.1...v0.1.0
[0.0.1]: https://github.com/mawena/pulse/releases/tag/v0.0.1
