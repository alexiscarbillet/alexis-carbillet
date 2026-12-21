---
title: "Accueil du labo"
description: "La page d'accueil du laboratoire : une tuile pour chaque application du foyer et, pour les administrateurs, des liens vers les outils de la grappe."
---

# Accueil du labo

![Icône de l'accueil](../../../../assets/app-icons/home.svg){ .platform-logo }

La page que nos navigateurs et nos téléphones ouvrent en premier : une tuile pour chaque application du foyer, avec sa propre icône, et des liens vers les outils de la grappe. C'est une variante de Dashy avec notre propre catalogue.

**Technologies :** `Dashy` `Vue.js` `Node.js`

## Fonctionnalités principales

- **Une tuile par application :** chaque application du foyer, avec des icônes dessinées pour le laboratoire et gardées dans le dépôt.
- **Adaptée au certificat :** le rôle du certificat parvient à la page ; un membre ne voit ni la section Grappe ni les tuiles de mes applications personnelles, comme le crochetage.
- **Modifiée par Git :** les liens sont intégrés à l'image, et l'enregistrement depuis le navigateur est désactivé. Un changement passe par une fusion.
- **Aucune requête sortante :** les vérifications d'état et le mandataire CORS sont désactivés, donc le pod n'appelle jamais rien.
- **Verrouillée :** système de fichiers racine en lecture seule, aucune capacité, aucune donnée stockée.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| home / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-homepage` | cpu 25m, memory 96Mi | cpu 500m, memory 256Mi |

Aucun volume : la page est statique.

## Sauvegardes et autoréparation

- Rien à sauvegarder : tout est dans l'image, construite à partir de Git.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-homepage](https://github.com/alexiscarbillet/homelab-homepage)
- Déployé par : `homelab-gitops` (privé)
- Projet d'origine : [Dashy](https://github.com/Lissy93/dashy) (MIT)
