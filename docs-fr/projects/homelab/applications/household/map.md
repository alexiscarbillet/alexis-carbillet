---
title: "Carte de voyages"
description: "Un atlas de voyages : un globe 3D autohébergé pour marquer les pays et les régions visités."
---

# Carte de voyages

![Icône de la carte de voyages](../../../../assets/app-icons/map.svg){ .platform-logo }

Un atlas de voyages : un globe 3D autohébergé pour marquer les pays et les régions visités.

**Technologies :** `Node.js 24` `three.js` `globe.gl` `Vite` `node:sqlite`

## Fonctionnalités principales

- **Globe 3D :** un globe WebGL avec les couches des pays et des régions de premier niveau, et des étiquettes au survol.
- **Voyages en solo et à deux :** comparer où chacun de nous est allé, seul ou ensemble.
- **Autohébergé :** les données cartographiques et les textures sont servies par l'application ; rien ne se charge depuis des CDN tiers.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| map / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-map:sha-9c9c96f` | cpu 50m, memory 96Mi | cpu 500m, memory 384Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| map-data | 2Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-map](https://github.com/alexiscarbillet/homelab-map)
- Déployé par : `homelab-gitops` (privé)
