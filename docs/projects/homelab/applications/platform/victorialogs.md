---
title: "VictoriaLogs"
description: "Every container log and Kubernetes event, searchable in one place."
---

# VictoriaLogs

![VictoriaMetrics logo](../../../../assets/logos/victoriametrics.svg){ .platform-logo .platform-logo--mono }

Every container log and Kubernetes event, searchable in one place.

## Key features

- **Container logs:** vlagent on the node ships every container's output, with JSON logs from the apps parsed into fields.
- **Kubernetes events:** KENT keeps events (crash loops, failed mounts, evictions) long after Kubernetes forgets them.
- **Queried from Grafana:** logs sit next to metrics and traces on the same dashboards.

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| vlsingle-vmks / vlsingle | Deployment | `victoriametrics/victoria-logs:v1.55.0` | cpu 50m, memory 128Mi | memory 768Mi |
| kent-exporter / kent-exporter | Deployment | `staslevchenko/kent:0.4.0` | cpu 25m, memory 48Mi | cpu 150m, memory 128Mi |
| vlagent-vmks / vlagent | DaemonSet | `victoriametrics/vlagent:v1.55.0` | cpu 25m, memory 64Mi | memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| vlsingle-vmks | 15Gi | local-path |

## Sources

- Deployed by the `victoria-metrics-k8s-stack` chart, and KENT by its own `kent-exporter` chart
- Upstream: <https://victoriametrics.com/products/victorialogs/>, <https://github.com/lev-stas/KENT>
