---
title: "Films"
description: "Les films à voir et les films vus : ce qui joue en salle et en diffusion en continu, nos notes et des suggestions."
---

# Films

![Icône des films](../../../../assets/app-icons/movies.svg){ .platform-logo }

Qu'est-ce qu'on regarde ce soir? Cette application liste ce qui joue en salle et sur nos services de diffusion, se souvient de ce que chacun a vu et aimé, et suggère le prochain.

**Technologies :** `Node.js 24` `node:sqlite` `TMDB API` `OpenTelemetry`

## Fonctionnalités principales

- **Où regarder :** les films en salle et sur les services de diffusion au Canada, avec des filtres par catégorie, nouveautés et classiques.
- **Deux personnes, deux avis :** marquer un film comme vu seul ou ensemble ; chacun note et commente seulement pour lui-même.
- **Des suggestions motivées :** pour une personne ou pour les deux, « parce que vous avez aimé… ». Un simple calcul de points sur les réalisateurs, la distribution, les genres et les thèmes, sans modèle entraîné.
- **Les commentaires comptent :** une petite liste de mots en anglais et en français lit le ton d'un commentaire et ajuste les suggestions.
- **Mises à jour quotidiennes :** le catalogue se rafraîchit chaque jour, et les affiches sont servies par l'application.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| movies / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-movies:sha-f2bbd82` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| movies-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail, tout comme un catalogue qui cesse de se mettre à jour.

## Sources

- Dépôt : [homelab-movies](https://github.com/alexiscarbillet/homelab-movies)
- Déployé par : `homelab-gitops` (privé)
- Données des films : [TMDB](https://www.themoviedb.org), avec la disponibilité en diffusion de [JustWatch](https://www.justwatch.com). L'application utilise l'API de TMDB, mais n'est ni approuvée ni certifiée par TMDB.
