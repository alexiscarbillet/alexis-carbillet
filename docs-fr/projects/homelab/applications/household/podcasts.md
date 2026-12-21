---
title: "Balados"
description: "Les balados : les épisodes que chacun a écoutés, les nouveaux épisodes, les notes et des suggestions."
---

# Balados

![Icône des balados](../../../../assets/app-icons/podcasts.svg){ .platform-logo }

Quels balados suivons-nous, et quoi de neuf dans chacun? Cette application garde les épisodes que chacun a écoutés, montre les nouveaux et suggère le prochain balado. C'est la sœur de [Séries](series.md) et de [Films](movies.md).

**Technologies :** `Node.js 24` `node:sqlite` `Apple Podcasts directory` `RSS` `OpenTelemetry`

## Fonctionnalités principales

- **Épisode par épisode :** un balado ajouté à une liste commence à son dernier épisode ; chaque épisode peut être coché comme écouté, ou tout l'arriéré marqué comme écouté d'un coup.
- **De nouveaux épisodes chaque jour :** l'application lit chaque jour le flux de chaque balado de nos listes et place en tête ceux qui ont de nouveaux épisodes.
- **Des palmarès pour découvrir :** les meilleurs balados au Canada et en France, le haut de chaque genre et les sorties de la semaine ; une recherche trouve n'importe quel autre balado de l'annuaire d'Apple.
- **Des suggestions motivées :** un simple calcul de points sur les animateurs, les genres, les mots-clés du flux et la langue, sans modèle entraîné. Abandonner un balado pèse contre ce qu'il a en commun avec d'autres.
- **Une lecture prudente des flux :** les flux viennent de n'importe quel hôte ; l'application ne récupère donc que des adresses Internet publiques, revérifie chaque redirection et s'arrête à 15 Mo.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| podcasts / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-podcasts` | cpu 25m, memory 64Mi | cpu 1500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| podcasts-data | 1Gi | local-path |
| podcasts-artwork | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic ; le cache des pochettes est exclu, puisque l'application le télécharge de nouveau.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail, tout comme des palmarès qui cessent de se mettre à jour.

## Sources

- Dépôt : [homelab-podcasts](https://github.com/alexiscarbillet/homelab-podcasts)
- Déployé par : `homelab-gitops` (privé)
- Données des balados : l'annuaire et les palmarès publics d'[Apple Podcasts](https://podcasts.apple.com), et le flux RSS de chaque balado. Non approuvé par Apple.
