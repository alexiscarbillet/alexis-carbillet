---
title: "Argo CD"
description: "GitOps controller: everything in the cluster is declared in Git and synced by Argo CD."
---

# Argo CD

![Argo logo](../../../../assets/logos/argo.svg){ .platform-logo }

GitOps controller: everything in the cluster is declared in Git and synced by Argo CD.

## Key features

- **App of apps:** two root Applications (infrastructure, apps) create everything else.
- **Automated sync:** prune and self-heal on: a manual change in the cluster is reverted.
- **Image Updater:** watches GHCR and bumps each app to its newest `sha-` image.
- **Certificate sign-in:** Dex reads the identity verified by an mTLS proxy.
- **Admin password on top:** the [admin gate](admin-gate.md) asks the admin for a password once every 12 hours, shared with Argo Workflows and Alertmanager.

## Deployed resources

Namespace `argocd`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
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

- Helm chart: `argo-cd` 10.20.4 (https://argoproj.github.io/argo-helm)
- Upstream: <https://argo-cd.readthedocs.io/>
