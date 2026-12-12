---
title: "Alertmanager"
description: "Routes every alert to our phones and to the self-healing workflows."
---

# Alertmanager

![Prometheus logo](../../../../assets/logos/prometheus.svg){ .platform-logo }

Routes every alert to our phones and to the self-healing workflows.

## Key features

- **Two receivers:** push notifications through [ntfy](../raspberry-pi/ntfy.md), and a webhook to [Argo Events](argo-workflows.md) that starts the matching self-healing workflow.
- **Grouping:** related alerts arrive as one notification instead of a burst.
- **One inbox for security:** [Falco](falco.md) events reach it through Falcosidekick.
- **Certificate sign-in:** the UI is behind an [nginx mTLS proxy](nginx-mtls-proxies.md).

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| vmalertmanager-vmks / alertmanager | StatefulSet | `prom/alertmanager:v0.35.0` | cpu 25m, memory 64Mi | memory 192Mi |
| vmalertmanager-vmks / config-reloader | StatefulSet | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| storage-alertmanager-0 | 50Mi | local-path |

## Sources

- Deployed by the `victoria-metrics-k8s-stack` chart, see [VictoriaMetrics](victoriametrics.md)
- Upstream: <https://prometheus.io/docs/alerting/latest/alertmanager/>
