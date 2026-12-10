---
title: "Exporters"
description: "The small services that turn the node, the cluster, the endpoints and the certificates into metrics."
---

# Exporters

![Prometheus logo](../../../../assets/logos/prometheus.svg){ .platform-logo }

The small services that turn the node, the cluster, the endpoints and the certificates into metrics.

## Key features

- **node-exporter:** CPU, memory, disk and network of the server, plus a few custom host checks.
- **kube-state-metrics:** the state of every Kubernetes object: restarts, rollouts, jobs.
- **blackbox-exporter:** probes every app over HTTPS, with and without a client certificate, so a broken sign-in is caught too.
- **x509-certificate-exporter:** the expiry of every certificate in the cluster and of the K3s certificates on the node.

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| vmks-node-exporter / node-exporter | DaemonSet | `quay.io/prometheus/node-exporter:v1.12.1` | cpu 25m, memory 32Mi | memory 64Mi |
| vmks-kube-state-metrics / kube-state-metrics | Deployment | `registry.k8s.io/kube-state-metrics/kube-state-metrics:v2.20.0` | cpu 20m, memory 48Mi | memory 128Mi |
| blackbox-exporter / blackbox-exporter | Deployment | `quay.io/prometheus/blackbox-exporter:v0.29.1` | cpu 10m, memory 32Mi | memory 64Mi |
| x509-certificate-exporter / x509-certificate-exporter | Deployment | `quay.io/enix/x509-certificate-exporter:4.2.4` | cpu 10m, memory 32Mi | cpu 1, memory 128Mi |
| x509-certificate-exporter-k3s / x509-certificate-exporter | DaemonSet | `quay.io/enix/x509-certificate-exporter:4.2.4` | cpu 5m, memory 16Mi | cpu 1, memory 64Mi |

## Sources

- Upstream: <https://github.com/prometheus/node_exporter>, <https://github.com/kubernetes/kube-state-metrics>, <https://github.com/prometheus/blackbox_exporter>, <https://github.com/enix/x509-certificate-exporter>
