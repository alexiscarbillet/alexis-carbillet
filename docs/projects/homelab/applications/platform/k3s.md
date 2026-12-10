---
title: "K3s"
description: "The Kubernetes distribution: a single binary, one node for the control plane and every workload."
---

# K3s

![K3s logo](../../../../assets/logos/k3s.svg){ .platform-logo }

The Kubernetes distribution: a single binary, one node for the control plane and every workload.

## Key features

- **One node:** the control plane and all workloads run on the [server](../../hardware/server.md).
- **Installed by Ansible:** the version and the flags are in the GitOps repository, like everything else.
- **Bundled pieces kept small:** flannel and kube-proxy are disabled in favour of [Cilium](cilium.md); [Traefik](traefik.md), CoreDNS, metrics-server and the local-path storage come with K3s.

## Deployed resources

Namespace `kube-system`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| k3s | Host service | `v1.37.2+k3s1` | - | - |
| coredns / coredns | Deployment | `rancher/mirrored-coredns-coredns:1.14.7` | - | - |
| metrics-server / metrics-server | Deployment | `rancher/mirrored-metrics-server:v0.9.0` | - | - |
| local-path-provisioner / local-path-provisioner | Deployment | `rancher/local-path-provisioner:v0.0.37` | - | - |

## Sources

- Installed by: `homelab-gitops` Ansible roles (private)
- Upstream: <https://k3s.io/>
