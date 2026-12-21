---
title: "Séries"
description: "Les séries télé : où chacun en est, les nouveaux épisodes, les notes et des suggestions."
---

# Séries

![Icône des séries](../../../../assets/app-icons/series.svg){ .platform-logo }

On était rendus à quel épisode? Cette application se souvient de la saison et de l'épisode atteints par chacun, nous prévient quand de nouveaux épisodes sortent et suggère la prochaine série. C'est la sœur de [Films](movies.md).

**Technologies :** `Node.js 24` `node:sqlite` `TMDB API` `OpenTelemetry`

## Fonctionnalités principales

- **Un toucher par épisode :** notre liste commence par les séries qui ont de nouveaux épisodes, et un bouton marque le suivant comme vu.
- **Seul ou ensemble :** chacun a sa propre progression. Quand deux personnes regardent une série ensemble, après accord des deux, un toucher fait avancer les deux.
- **De nouveaux épisodes chaque jour :** l'application vérifie chaque jour les séries de nos listes. Une série terminée revient quand une nouvelle saison commence.
- **Où regarder :** les séries diffusées cette semaine et sur les services de diffusion au Canada, avec des filtres par catégorie, nouveautés et classiques.
- **Des suggestions motivées :** un simple calcul de points sur les créateurs, la distribution, les genres et les thèmes, sans modèle entraîné. Abandonner une série pèse contre ce qu'elle a en commun avec d'autres.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| series / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-series` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| series-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail, tout comme un catalogue qui cesse de se mettre à jour.

## Sources

- Dépôt : [homelab-series](https://github.com/alexiscarbillet/homelab-series)
- Déployé par : `homelab-gitops` (privé)
- Données des séries : [TMDB](https://www.themoviedb.org), avec la disponibilité en diffusion de [JustWatch](https://www.justwatch.com). L'application utilise l'API de TMDB, mais n'est ni approuvée ni certifiée par TMDB.
