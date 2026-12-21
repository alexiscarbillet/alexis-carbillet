---
title: "Sealed Secrets"
description: "Des secrets chiffrés qui peuvent vivre dans Git."
---

# Sealed Secrets

![Logo de Sealed Secrets](../../../../assets/logos/sealed-secrets.svg){ .platform-logo }

Des secrets chiffrés qui peuvent vivre dans Git.

## Fonctionnalités principales

- **Des secrets dans Git :** seul le contrôleur dans la grappe peut les déchiffrer.
- **Alertes de rotation :** le jeton GitHub qui sert à tirer les images est vérifié automatiquement, et une alerte prévient avant son expiration.

## Ressources déployées

Espace de noms `argocd`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| sealed-secrets-controller / sealed-secrets-controller | Deployment | `docker.io/bitnami/sealed-secrets-controller:0.41.2` | cpu 25m, memory 64Mi | memory 256Mi |


## Sources

- Projet d'origine : <https://github.com/bitnami-labs/sealed-secrets>
