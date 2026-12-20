---
title: "nginx mTLS proxies"
description: "Certificate sign-in in front of the platform UIs that have none of their own."
---

# nginx mTLS proxies

![nginx logo](../../../../assets/logos/nginx.svg){ .platform-logo }

Certificate sign-in in front of the platform UIs that have none of their own.

## Key features

- **One small proxy per UI:** Alertmanager, Argo CD, Argo Workflows, Grafana, VictoriaLogs and VictoriaMetrics.
- **Same identity as the apps:** Traefik verifies the client certificate, and the proxy passes the verified user on.
- **A password for the admin tools:** in front of Argo CD, Argo Workflows and Alertmanager, the [admin gate](admin-gate.md) also asks for the admin password; household members are refused.
- **Unprivileged:** the `nginx-unprivileged` image, read-only, with a tiny footprint.

## Deployed resources

Namespace `kube-system`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| alertmanager-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| argocd-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| grafana-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| vls-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| vms-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |
| workflows-mtls-proxy / nginx | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |

## Sources

- Upstream: <https://github.com/nginx/docker-nginx-unprivileged>
