---
title: "Sealed Secrets"
description: "Encrypted secrets that can live in Git."
---

# Sealed Secrets

![Sealed Secrets logo](../../../../assets/logos/sealed-secrets.svg){ .platform-logo }

Encrypted secrets that can live in Git.

## Key features

- **Secrets in Git:** only the controller in the cluster can decrypt them.
- **Rotation alerts:** the GitHub token used to pull images is checked automatically and alerts before it expires.

## Deployed resources

Namespace `argocd`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| sealed-secrets-controller / sealed-secrets-controller | Deployment | `docker.io/bitnami/sealed-secrets-controller:0.41.2` | cpu 25m, memory 64Mi | memory 256Mi |


## Sources

- Upstream: <https://github.com/bitnami-labs/sealed-secrets>
