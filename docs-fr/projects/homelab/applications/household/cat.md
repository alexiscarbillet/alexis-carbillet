---
title: "Compagnie du chat"
description: "De la compagnie pour le chat : la télé joue une vidéo à bas volume quand personne n'est à la maison, puis s'éteint."
---

# Compagnie du chat

![Icône de la compagnie du chat](../../../../assets/app-icons/cat.svg){ .platform-logo }

Quand nous laissons le chat seul pour la journée, cette application allume la télé du salon à bas volume, fait jouer des vidéos faites pour les chats, prend des pauses, et éteint la télé à notre retour. On peut la lancer sur demande ou chaque semaine à des heures fixes.

**Technologies :** `Node.js 24` `node:sqlite` `Roku ECP` `OpenTelemetry`

## Fonctionnalités principales

- **« Je pars » et « Je suis revenu » :** un bouton pour un nombre d'heures d'absence, ou des heures hebdomadaires qui démarrent toutes seules.
- **Jeu et repos :** la télé joue quelques minutes, puis reste éteinte quelques minutes, et ainsi de suite, pour que le chat ne soit pas devant un écran toute la journée.
- **Une liste de vidéos :** des vidéos YouTube, l'une après l'autre, la suivante s'ouvrant quand l'une se termine.
- **Le bon volume :** une télé Roku n'indique pas son volume et n'accepte que des pas ; l'application descend donc jusqu'au silence, puis remonte au niveau du chat, et remet notre propre niveau avant d'éteindre.
- **Hors de notre chemin :** elle ne démarre que si la télé est éteinte. Dès que quelqu'un éteint la télé ou ouvre une autre chaîne, elle laisse la télé tranquille jusqu'à la fois suivante.
- **Se souvient après un redémarrage :** ce qu'elle est en train de faire est gardé dans la base de données ; un redémarrage n'oublie jamais une télé allumée.
- **Un accès réseau serré :** le protocole de contrôle de la télé n'a pas de mot de passe ; une politique réseau ne laisse donc l'application joindre que cette adresse, et rien d'autre.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| cat / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-cat` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| cat-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-cat](https://github.com/alexiscarbillet/homelab-cat)
- Déployé par : `homelab-gitops` (privé)
