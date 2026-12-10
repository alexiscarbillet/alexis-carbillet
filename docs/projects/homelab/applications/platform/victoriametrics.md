---
title: "VictoriaMetrics"
description: "Metrics storage and scraping, and the alert rules."
---

# VictoriaMetrics

![VictoriaMetrics logo](../../../../assets/logos/victoriametrics.svg){ .platform-logo .platform-logo--mono }

Metrics storage and scraping, and the alert rules.

## Key features

- **Metrics:** VictoriaMetrics single node, fed by vmagent from every annotated pod and the [exporters](exporters.md).
- **Alert rules:** vmalert evaluates the generated rules and hands firing alerts to [Alertmanager](alertmanager.md).
- **One operator:** the VictoriaMetrics operator also runs [VictoriaLogs](victorialogs.md) and [Alertmanager](alertmanager.md) from the same Helm chart.

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| victoria-metrics-k8s-stack-victoria-metrics-operator / operator | Deployment | `victoriametrics/operator:v0.75.2` | cpu 25m, memory 64Mi | memory 256Mi |
| vmsingle-vmks / vmsingle | Deployment | `victoriametrics/victoria-metrics:v1.157.0` | cpu 100m, memory 512Mi | memory 2Gi |
| vmagent-vmks / vmagent | Deployment | `victoriametrics/vmagent:v1.157.0` | cpu 50m, memory 128Mi | memory 512Mi |
| vmagent-vmks / config-reloader | Deployment | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |
| vmalert-vmks / vmalert | Deployment | `victoriametrics/vmalert:v1.157.0` | cpu 25m, memory 64Mi | memory 256Mi |
| vmalert-vmks / config-reloader | Deployment | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |
| vmauth-vmks-internal / vmauth | Deployment | `victoriametrics/vmauth:v1.157.0` | cpu 50m, memory 100Mi | cpu 200m, memory 300Mi |
| vmauth-vmks-internal / config-reloader | Deployment | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| vmsingle-vmks | 20Gi | local-path |

## Sources

- Helm chart: `victoria-metrics-k8s-stack` 0.99.1 (https://victoriametrics.github.io/helm-charts/)
- Upstream: <https://victoriametrics.com/>
