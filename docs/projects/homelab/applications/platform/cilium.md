---
title: "Cilium"
description: "eBPF networking: pod network, kube-proxy replacement and network policies."
---

# Cilium

![Cilium logo](../../../../assets/logos/cilium.svg){ .platform-logo }

eBPF networking: pod network, kube-proxy replacement and network policies.

## Key features

- **kube-proxy replacement:** services handled in eBPF.
- **Network policies:** every app only accepts traffic from Traefik and the metrics scraper; an admission policy refuses wider rules.
- **Hubble:** flow visibility for debugging policies.

## Deployed resources

Namespace `kube-system`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| cilium-operator / cilium-operator | Deployment | `quay.io/cilium/operator-generic:v1.20.5` | - | - |
| cilium / cilium-agent | DaemonSet | `quay.io/cilium/cilium:v1.20.5` | - | - |
| cilium-envoy / cilium-envoy | DaemonSet | `quay.io/cilium/cilium-envoy:v1.39.6-1794557904-dee711ff0e84b106edd0abcdd71961af1b870359` | - | - |


## Sources

- Helm chart: `cilium` 1.20.5 (https://helm.cilium.io)
- Upstream: <https://cilium.io/>
