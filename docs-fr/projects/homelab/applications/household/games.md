---
title: "Jeux"
description: "Les jeux du foyer dans une seule application, avec un seul compte pour tous."
---

# Jeux

![Icône des jeux](../../../../assets/app-icons/games.svg){ .platform-logo }

Les jeux du foyer dans une seule application, avec un seul compte pour tous.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Dix-neuf jeux :** échecs, dames, puissance 4, reversi, bataille navale, huit américain, rami, tuiles de mots, tic-tac-toe, mot du jour, mots croisés, mots cachés, pendu, sudoku, nonogramme, démineur, 2048, compte est bon et solitaire.
- **Deux joueurs, deux appareils :** les échecs, les dames, le puissance 4, le reversi, la bataille navale, le huit américain, le rami et les tuiles de mots se jouent contre une autre personne, chacun sur son appareil, les coups arrivant en direct. Tous sauf les échecs se jouent aussi contre l'ordinateur.
- **Trois langues :** les jeux de mots en anglais, en français et en espagnol.
- **Progression enregistrée :** chaque partie est enregistrée au fil du jeu.

## Captures d'écran

*Une copie locale de l'application, sans partie jouée encore.*

![L'accueil des jeux : les filtres par catégorie, les trois jeux du jour, puis les jeux à deux](../../../../assets/images/screenshots/games-home.png){ loading=lazy }

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| games / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-games:sha-a053259` | cpu 25m, memory 96Mi | cpu 1, memory 384Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| games-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-games](https://github.com/alexiscarbillet/homelab-games)
- Déployé par : `homelab-gitops` (privé)
