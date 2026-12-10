---
title: "Grafana"
description: "Dashboards as code, loaded from a Helm chart of JSON files."
---

# Grafana

![Grafana logo](../../../../assets/logos/grafana.svg){ .platform-logo }

Dashboards as code, loaded from a Helm chart of JSON files.

## Key features

- **Dashboards in Git:** a sidecar loads every dashboard from ConfigMaps built by the `grafana-dashboards` chart.
- **Per-app dashboards:** requests, errors and latency from each app's metrics, plus node, Trivy and certificate dashboards.

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| vmks-grafana / grafana-sc-dashboard | Deployment | `quay.io/kiwigrid/k8s-sidecar:2.14.3` | - | - |
| vmks-grafana / grafana-sc-datasources | Deployment | `quay.io/kiwigrid/k8s-sidecar:2.14.3` | - | - |
| vmks-grafana / grafana | Deployment | `docker.io/grafana/grafana:13.3.1-distroless` | cpu 50m, memory 128Mi | memory 384Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| vmks-grafana | 5Gi | local-path |

## Sources

- Upstream: <https://grafana.com/>
