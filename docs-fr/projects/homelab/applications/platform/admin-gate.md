---
title: "Contrôle d'administration"
description: "Un mot de passe en plus du certificat client pour les outils d'administration qui peuvent modifier le laboratoire."
---

# Contrôle d'administration

Un mot de passe en plus du certificat client pour les outils d'administration qui peuvent modifier le laboratoire.

**Technologies :** `Node.js 24` `Traefik forwardAuth`

## Pourquoi

Chaque application demande déjà un certificat client, mais un certificat vit dans le navigateur : un portable ou un téléphone déverrouillé ouvre tout. Les trois outils qui peuvent modifier le laboratoire, [Argo CD](argo-cd.md), [Argo Workflows](argo-workflows.md) et [Alertmanager](alertmanager.md) (mises en sourdine), demandent maintenant aussi le mot de passe de l'administrateur, gardé dans un gestionnaire de mots de passe qui se verrouille seul. Les applications du foyer, Grafana et les journaux ne changent pas.

## Fonctionnalités principales

- **Une connexion pour les trois outils :** un témoin de session signé pour le domaine du laboratoire, valide 12 heures et lié au nom du certificat.
- **Le certificat d'abord :** Traefik vérifie le certificat avant d'interroger le contrôle ; le certificat d'un membre du foyer est refusé, et la sonde de surveillance ne peut que lire.
- **Petit et sans état :** un seul fichier Node.js sans dépendance, exécuté depuis une ConfigMap sur l'image Node officielle ; un redémarrage ne déconnecte personne.
- **Verrou contre la force brute :** cinq mauvais mots de passe en 15 minutes bloquent la connexion pendant 15 minutes.
- **Rien en clair :** seulement un hachage scrypt du mot de passe, scellé avec [Sealed Secrets](sealed-secrets.md) ; les connexions et les échecs sont journalisés, jamais le mot de passe.
- **Isolé :** seul Traefik peut le joindre, et lui ne peut rien joindre.
- **Testé en CI :** les tests tournent à chaque push, et une vérification garantit que le script déployé correspond à sa source.

## Le parcours d'une requête

1. Traefik vérifie le certificat client et transmet son identité.
2. L'intergiciel forwardAuth de Traefik demande au contrôle : laisser passer, ou non?
3. Sans session valide, une page est redirigée vers la page de connexion et revient après le mot de passe ; les appels d'API reçoivent un 401.

## Ressources déployées

Espace de noms `kube-system`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| admin-gate / gate | Deployment | `node:24-alpine` | cpu 10m, memory 48Mi | memory 128Mi |

## Sources

- Déployé par : `homelab-gitops` (privé)
