---
title: "Traefik"
description: "Ingress controller (bundled with K3s), terminating TLS and verifying client certificates."
---

# Traefik

![Traefik Proxy logo](../../../../assets/logos/traefik.svg){ .platform-logo }

Ingress controller (bundled with K3s), terminating TLS and verifying client certificates.

## Key features

- **mTLS everywhere:** every UI requires a client certificate signed by the lab CA.
- **Identity headers:** the verified certificate subject is passed to the apps, which use it as the account.
- **mTLS proxies:** small nginx proxies put the same check in front of UIs that cannot read the headers themselves (Grafana, Argo, VictoriaMetrics).

## Deployed resources

Namespace `kube-system`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| traefik / traefik | Deployment | `rancher/mirrored-library-traefik:3.7.15` | - | - |


## Sources

- Bundled with K3s, configured with a HelmChartConfig
- Upstream: <https://traefik.io/>
