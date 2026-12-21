---
title: "Planificateur de voyages"
description: "Des voyages planifiés ensemble : les lieux sur une carte, un tableau par jour, les hébergements et les billets."
---

# Planificateur de voyages

![Icône du planificateur de voyages](../../../../assets/app-icons/travel.svg){ .platform-logo }

Où allons-nous, que fait-on chaque jour, où dort-on, et où est ce billet de train? Cette application garde nos voyages, planifiés ensemble, de la première idée jusqu'aux cartes d'embarquement. Là où la [Carte de voyages](map.md) se souvient d'où nous sommes allés, celle-ci planifie où nous irons.

**Technologies :** `Node.js 24` `node:sqlite` `SVG` `Natural Earth` `GeoNames` `OpenTelemetry`

## Fonctionnalités principales

- **Idées et voyages :** un voyage sans dates est une idée, un endroit où aller un jour ; avec des dates, il affiche un compte à rebours, puis « jour 3 » pendant le séjour. Tous sont placés sur une même carte du monde.
- **Un tableau par jour :** des activités avec heures, lieux, liens, coûts et une case « fait », plus l'hébergement de la nuit, ou un avertissement quand une nuit n'en a pas. Déplacer un voyage d'une semaine déplace ses jours avec lui.
- **Trajet et hébergements :** les lieux du voyage dans l'ordre sur la carte, avec la distance entre eux ; hôtels et appartements avec arrivée, départ, numéro de réservation et lien.
- **Billets :** des PDF et des photos jusqu'à 10 Mo, joints au voyage, à un hébergement ou à une activité. Le serveur vérifie ce qu'est vraiment chaque fichier et le sert avec une politique de contenu stricte.
- **Aucun service externe :** la carte est dessinée à partir des contours des pays fournis avec l'application, et la recherche de lieux porte sur 34 000 villes gardées sur le serveur. Un lien Google Maps ou OpenStreetMap collé donne ses coordonnées.

## Captures d'écran

*Des données de démonstration inventées, sur une copie locale de l'application.*

![Un voyage à Lisbonne et Porto : les jours avec leurs hébergements, heures, activités et coûts](../../../../assets/images/screenshots/travel-days.png){ loading=lazy }

![Le même voyage sur la carte : le trajet de Lisbonne à Sintra et Porto, avec les distances](../../../../assets/images/screenshots/travel-map.png){ loading=lazy }

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| travel / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-travel` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| travel-data | 3Gi | local-path |

## Sauvegardes et autoréparation

- La base de données et les billets sur un même volume, sauvegardé par restic chaque nuit.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail ; une alerte prévient avant que l'espace pour les billets soit plein.

## Sources

- Dépôt : [homelab-travel](https://github.com/alexiscarbillet/homelab-travel)
- Déployé par : `homelab-gitops` (privé)
- Carte : [Natural Earth](https://www.naturalearthdata.com) (domaine public). Lieux : [GeoNames](https://www.geonames.org) (CC BY 4.0).
