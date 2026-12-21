---
title: "restic"
description: "Sauvegardes de chaque volume d'application, gardées en local et hors site."
---

# restic

![Logo de restic](../../../../assets/logos/restic.png){ .platform-logo }

Sauvegardes de chaque volume d'application, gardées en local et hors site.

## Fonctionnalités principales

- **Chaque volume d'application :** un dépôt restic sur le serveur, avec des instantanés dédupliqués.
- **Copie hors site :** les mêmes instantanés sont copiés vers Cloudflare R2.
- **Vérifiées automatiquement :** un flux relit un échantillon des données, et une sauvegarde manquée déclenche une alerte et est relancée.

## Ressources déployées

Espace de noms `backups`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| restic-backup / restic | CronJob | `restic/restic:0.20.0` | cpu 100m, memory 128Mi | cpu 500m, memory 512Mi |
| restic-verify / restic | CronWorkflow | `restic/restic:0.20.0` | - | - |

## Sources

- Projet d'origine : <https://restic.net/>
