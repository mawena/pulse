# Feuille de route

Le suivi détaillé des phases initiales est dans [`ai/tracker.md`](ai/tracker.md).

## Phases terminées
- **0.1.0** : connexion via Portier (client OIDC sans dépendance, PKCE, RS256 par JWKS, bouton sur `/login`, tests)
- **0.2.0** : charte Graphite (thème clair et sombre, Inter / JetBrains Mono, icônes Lucide, graphiques)
- **0.3.0** : mise en ligne (404 propre, noindex, Open Graph, favicon, sauvegarde MySQL, nginx durci)

## Phase — À venir
- [ ] Déclarer le client `pulse` dans Portier et renseigner le secret en production (Charles)
- [ ] Déployer et activer `PORTIER_ACTIF=true` en production (Charles)
