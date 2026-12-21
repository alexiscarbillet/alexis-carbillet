---
title: "Résolutions"
description: "Les résolutions du Nouvel An à deux : les nôtres, celles de l'autre, et où nous en sommes."
---

# Résolutions

![Icône des résolutions](../../../../assets/app-icons/resolutions.svg){ .platform-logo }

Des résolutions du Nouvel An qui ne s'arrêtent pas à la première semaine de janvier. Chacun écrit ses propres résolutions pour l'année et peut lire celles de l'autre, et celles qui se comptent sont suivies tout au long de l'année.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Les miennes et les siennes :** chacun ajoute, modifie et supprime seulement ses propres résolutions, et lit celles de l'autre.
- **Des résolutions qui se comptent :** « jouer au ping-pong 20 fois cette année » reçoit une cible, une barre de progression et un historique. Un toucher ajoute la partie du jour ; plusieurs à la fois, un autre jour ou une note passent par un court formulaire.
- **En avance ou en retard :** chaque résolution comptée indique si elle devance un rythme régulier sur l'année, ou de combien elle est en retard.
- **Des simples aussi :** une résolution sans nombre est simplement cochée une fois atteinte.
- **Une page par année :** en décembre, l'application s'ouvre sur l'année suivante, prête pour de nouvelles résolutions.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| resolutions / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-resolutions` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| resolutions-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-resolutions](https://github.com/alexiscarbillet/homelab-resolutions)
- Déployé par : `homelab-gitops` (privé)
