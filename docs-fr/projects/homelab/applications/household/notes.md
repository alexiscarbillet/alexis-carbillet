---
title: "Notes"
description: "Des notes partagées façon papillons adhésifs pour le foyer."
---

# Notes

![Icône des notes](../../../../assets/app-icons/notes.svg){ .platform-logo }

Des notes partagées façon papillons adhésifs pour le foyer.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Notes :** créer, modifier et colorer des notes, partagées entre les membres du foyer.
- **Markdown :** titres, listes, liens, code et listes de tâches, avec des onglets Écrire et Aperçu ; cocher une tâche l'enregistre directement depuis la carte.
- **Inspirée de Memos et de Kept :** un projet propre fait sur mesure, pas une variante.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| notes / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-notes:sha-f8b34c2` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| notes-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-notes](https://github.com/alexiscarbillet/homelab-notes)
- Déployé par : `homelab-gitops` (privé)
