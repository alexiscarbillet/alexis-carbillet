---
title: "Liste de rêves"
description: "Un suivi partagé de buts de vie, d'expériences et de destinations de voyage."
---

# Liste de rêves

![Icône de la liste de rêves](../../../../assets/app-icons/bucketlist.svg){ .platform-logo }

Un suivi partagé de buts de vie, d'expériences et de destinations de voyage.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Une liste partagée :** chaque membre du foyer peut voir et gérer toute la liste.
- **Connexion par certificat :** aucun mot de passe : le certificat client du foyer est le compte.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| bucketlist / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-bucketlist:sha-d2f9183` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| bucketlist-data | 5Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-bucketlist](https://github.com/alexiscarbillet/homelab-bucketlist)
- Déployé par : `homelab-gitops` (privé)
