---
title: "Crochetage"
description: "Un journal de crochetage : serrures ouvertes avec preuve, entraînement, outils, ceintures et objectif annuel."
---

# Crochetage

![Icône du crochetage](../../../../assets/app-icons/lockpicking.svg){ .platform-logo }

Un journal pour le crochetage comme loisir : les serrures ouvertes et leur preuve, les séances d'entraînement, les outils, et un long plan pour monter dans le classement par ceintures de la communauté (blanche, jaune, orange, verte, bleue, violette, brune, rouge, noire). Seulement des serrures qui m'appartiennent.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Serrures ouvertes, avec preuve :** la serrure, le jour, la technique (goupille par goupille, ratissage, contournement…), le temps qu'il a fallu, les outils utilisés, des notes, des photos et un lien vidéo. La première ouverture de chaque serrure est marquée, et une serrure qui a des ouvertures n'est jamais supprimée, pour que sa preuve reste.
- **Journal d'entraînement :** les séances avec leur durée, leur technique, leur objectif et les serrures pratiquées, et les minutes par mois sur la dernière année.
- **Outils :** chaque crochet et chaque clé de tension, avec ce pour quoi il est le meilleur et le nombre d'ouvertures où il a servi.
- **Serrures et ceintures :** les serrures possédées, voulues et parties, chacune avec sa ceinture et sa page sur le [LPU Belt Explorer](https://lpubelts.com/).
- **Avant d'acheter :** taper un modèle pour le trouver parmi mes serrures et ma liste de souhaits. S'il n'y est pas, un clic lance une recherche dans le Belt Explorer ; la ceinture lue là-bas est enregistrée avec le modèle, pour la prochaine fois. L'application elle-même n'appelle jamais Internet et n'embarque aucune liste de ceintures.
- **Feuille de route :** un objectif par année, avec une ceinture à atteindre et une serrure à viser, coché une fois fait. Le plan lui-même est privé : il est chargé une fois depuis le dépôt GitOps privé, puis gardé dans l'application.
- **Seulement pour moi :** un journal personnel. Seul mon certificat l'ouvre ; tout autre est refusé, et l'accueil cache sa tuile.
- **Des photos légères :** le navigateur réduit chaque photo à 2000 px et retire les métadonnées de l'appareil (lieu, téléphone) avant de l'envoyer.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| lockpicking / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-lockpicking` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| lockpicking-data (base de données et photos) | 2Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-lockpicking](https://github.com/alexiscarbillet/homelab-lockpicking)
- Déployé par : `homelab-gitops` (privé)
