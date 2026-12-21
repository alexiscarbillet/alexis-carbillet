---
title: "Argo CD"
description: "Contrôleur GitOps : tout ce qui est dans la grappe est déclaré dans Git et synchronisé par Argo CD."
---

# Argo CD

![Logo d'Argo](../../../../assets/logos/argo.svg){ .platform-logo }

Contrôleur GitOps : tout ce qui est dans la grappe est déclaré dans Git et synchronisé par Argo CD.

## Fonctionnalités principales

- **Application d'applications :** deux Applications racines (infrastructure, applications) créent tout le reste.
- **Synchronisation automatique :** nettoyage et autoréparation activés : un changement manuel dans la grappe est annulé.
- **Image Updater :** surveille GHCR et fait passer chaque application à sa plus récente image `sha-`.
- **Connexion par certificat :** Dex lit l'identité vérifiée par un mandataire mTLS.
- **Un mot de passe d'administration en plus :** le [contrôle d'administration](admin-gate.md) demande un mot de passe à l'administrateur une fois toutes les 12 heures, partagé avec Argo Workflows et Alertmanager.

## Ressources déployées

Espace de noms `argocd`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| argocd-applicationset-controller / applicationset-controller | Deployment | `quay.io/argoproj/argocd:v3.6.4` | cpu 25m, memory 64Mi | memory 192Mi |
| argocd-dex-server / dex-server | Deployment | `ghcr.io/dexidp/dex:v2.46.1` | cpu 10m, memory 32Mi | memory 96Mi |
| argocd-image-updater-controller / argocd-image-updater-controller | Deployment | `quay.io/argoprojlabs/argocd-image-updater:v1.5.0` | cpu 25m, memory 64Mi | memory 192Mi |
| argocd-notifications-controller / notifications-controller | Deployment | `quay.io/argoproj/argocd:v3.6.4` | - | - |
| argocd-redis / redis | Deployment | `ecr-public.aws.com/docker/library/redis:8.6.4-alpine` | cpu 25m, memory 64Mi | memory 192Mi |
| argocd-repo-server / repo-server | Deployment | `quay.io/argoproj/argocd:v3.6.4` | cpu 50m, memory 128Mi | memory 512Mi |
| argocd-server / server | Deployment | `quay.io/argoproj/argocd:v3.6.4` | cpu 50m, memory 128Mi | memory 384Mi |
| argocd-application-controller / application-controller | StatefulSet | `quay.io/argoproj/argocd:v3.6.4` | cpu 100m, memory 512Mi | memory 1536Mi |


## Sources

- Charte Helm : `argo-cd` 10.20.4 (https://argoproj.github.io/argo-helm)
- Projet d'origine : <https://argo-cd.readthedocs.io/>
