---
title: "Tetragon"
description: "eBPF security observability: process and file events with Kubernetes context."
---

# Tetragon

![Tetragon logo](../../../../assets/logos/tetragon.svg){ .platform-logo }

eBPF security observability: process and file events with Kubernetes context.

## Key features

- **Sensitive files:** a tracing policy watches reads of credentials and keys; any match is a critical alert.
- **Low overhead:** in-kernel filtering, only matching events leave the kernel.

## Deployed resources

Namespace `security`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| tetragon-operator / tetragon-operator | Deployment | `quay.io/cilium/tetragon-operator:v1.8.0` | cpu 10m, memory 64Mi | cpu 500m, memory 128Mi |
| tetragon / export-stdout | DaemonSet | `quay.io/cilium/hubble-export-stdout:v1.1.1` | - | - |
| tetragon / tetragon | DaemonSet | `quay.io/cilium/tetragon:v1.8.0` | cpu 50m, memory 128Mi | cpu 300m, memory 768Mi |


## Sources

- Helm chart: `tetragon` 1.8.0 (https://helm.cilium.io)
- Upstream: <https://tetragon.io/>
