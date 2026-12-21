---
title: "Entraînement"
description: "Un carnet de musculation et de course avec des profils d'équipement pour la maison et le gym."
---

# Entraînement

![Icône de l'entraînement](../../../../assets/app-icons/workout.svg){ .platform-logo }

Un carnet de musculation et de course avec des profils d'équipement pour la maison et le gym.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Un carnet par personne :** un carnet privé par personne, connectée par certificat.
- **Profils d'équipement :** les exercices proposés dépendent de l'endroit où se fait l'entraînement (maison ou gym).
- **Programmes :** des routines enregistrées, notées comme faites en un clic ou ajustées avant d'être notées.
- **Découvrir des exercices :** chercher et filtrer par muscle et par équipement, voir ce qu'on n'a pas encore essayé, ou laisser l'application en choisir un.
- **Carte du corps :** un schéma de face et de dos des muscles travaillés cette semaine.

## Captures d'écran

*Des données de démonstration inventées, sur une copie locale de l'application.*

![Le sélecteur d'exercices : taper « stepper » réduit la liste aux trois exercices sur stepper, avec leurs muscles](../../../../assets/images/screenshots/workout-picker.png){ loading=lazy }

![L'historique : une carte du corps des muscles travaillés cette semaine, puis chaque séance avec ses séries, une course et les mesures du stepper](../../../../assets/images/screenshots/workout-history.png){ loading=lazy }

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| workout / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-workout:sha-9331fc1` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| workout-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-workout](https://github.com/alexiscarbillet/homelab-workout)
- Déployé par : `homelab-gitops` (privé)
