---
title: "One Chicago"
description: "Un suivi chronologique de Chicago Fire, Chicago P.D., Chicago Med et Chicago Justice, avec un bouton pour lancer l'épisode sur la télé."
---

# One Chicago

![Icône de One Chicago](../../../../assets/app-icons/one-chicago.svg){ .platform-logo }

Chicago Fire, Chicago P.D., Chicago Med et Chicago Justice partagent des personnages et des histoires qui sautent d'une série à l'autre. Cette application place leurs épisodes dans un seul ordre de visionnement, se souvient d'où nous en sommes et ouvre le suivant sur la télé.

**Technologies :** `Node.js 24` `node:sqlite` `TVMaze API` `Roku ECP`

## Fonctionnalités principales

- **Une seule chronologie :** les épisodes des quatre séries dans l'ordre de diffusion, les épisodes croisés regroupés.
- **Données des épisodes :** les métadonnées des épisodes diffusés viennent de TVMaze, plus une carte des croisements tenue localement.
- **Regarder sur la télé :** un bouton ouvre l'épisode suivant dans Prime Video sur le Roku.
- **Progression :** les épisodes vus par série et au total, partagés par le foyer.
- **Remise à zéro :** seul le rôle d'administrateur peut remettre la progression à zéro.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| one-chicago / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-one-chicago:sha-5c70e55` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| one-chicago-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-one-chicago](https://github.com/alexiscarbillet/homelab-one-chicago)
- Déployé par : `homelab-gitops` (privé)
