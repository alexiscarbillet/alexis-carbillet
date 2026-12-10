---
title: "VictoriaTraces"
description: "OpenTelemetry traces from every household app."
---

# VictoriaTraces

![VictoriaMetrics logo](../../../../assets/logos/victoriametrics.svg){ .platform-logo .platform-logo--mono }

OpenTelemetry traces from every household app.

## Key features

- **OpenTelemetry:** the apps send their traces over OTLP.
- **Read in Grafana:** traces sit next to the metrics and logs of the same app.

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| vtsingle / vtsingle | StatefulSet | `victoriametrics/victoria-traces:v0.13.0` | cpu 25m, memory 64Mi | memory 384Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| server-volume-vtsingle-0 | 5Gi | local-path |

## Sources

- Upstream: <https://victoriametrics.com/products/victoriatraces/>
