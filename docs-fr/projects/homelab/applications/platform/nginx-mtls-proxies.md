---
title: "Mandataires nginx mTLS"
description: "La connexion par certificat devant les interfaces de la plateforme qui n'en ont pas."
---

# Mandataires nginx mTLS

![Logo de nginx](../../../../assets/logos/nginx.svg){ .platform-logo }

La connexion par certificat devant les interfaces de la plateforme qui n'en ont pas.

## Fonctionnalités principales

- **Un petit mandataire par interface :** Alertmanager, Argo CD, Argo Workflows, Grafana, VictoriaLogs et VictoriaMetrics.
- **La même identité que les applications :** Traefik vérifie le certificat client, et le mandataire transmet l'utilisateur vérifié.
- **Un mot de passe pour les outils d'administration :** devant Argo CD, Argo Workflows et Alertmanager, le [contrôle d'administration](admin-gate.md) demande aussi le mot de passe d'administration ; les membres du foyer sont refusés.
- **Sans privilèges :** l'image `nginx-unprivileged`, en lecture seule, très légère.

## Ressources déployées

Espace de noms `kube-system`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| alertmanager-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| argocd-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| grafana-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| vls-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| vms-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| workflows-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |

## Sources

- Projet d'origine : <https://github.com/nginx/docker-nginx-unprivileged>
