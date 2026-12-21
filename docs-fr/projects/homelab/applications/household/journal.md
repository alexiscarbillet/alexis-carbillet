---
title: "Journal"
description: "Un journal privé mensuel et annuel, un par personne."
---

# Journal

![Icône du journal](../../../../assets/app-icons/journal.svg){ .platform-logo }

Un journal privé mensuel et annuel, un par personne.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Un journal par personne :** chacun se connecte avec son propre certificat client et ne voit que ses propres entrées. L'un de nous peut aussi écrire dans le journal de l'autre, à sa demande.
- **Questions et thèmes :** des modèles de questions pour les bilans mensuels et annuels, et un thème par personne.
- **Des questions qui changent :** chaque entrée part des modèles, puis ses questions peuvent être modifiées, retirées ou ajoutées ; un mois ou une année peut donc poser d'autres questions que le précédent.
- **Noms :** chaque personne est affichée avec un nom choisi dans l'application.
- **Corbeille :** les entrées supprimées peuvent être restaurées pendant sept jours, ou supprimées pour de bon.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| journal / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-journal:sha-84a959d` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| journal-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-journal](https://github.com/alexiscarbillet/homelab-journal)
- Déployé par : `homelab-gitops` (privé)
