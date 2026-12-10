---
title: "Falco"
description: "Runtime threat detection from kernel events."
---

# Falco

![Falco logo](../../../../assets/logos/falco.svg){ .platform-logo }

Runtime threat detection from kernel events.

## Key features

- **Runtime rules:** alerts on shells in containers, unexpected file access and similar behavior.
- **Falcosidekick:** forwards events to Alertmanager.

## Deployed resources

Namespace `security`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| falco-falcosidekick / falcosidekick | Deployment | `docker.io/falcosecurity/falcosidekick:2.35.1` | cpu 10m, memory 32Mi | memory 96Mi |
| falco / falco | DaemonSet | `docker.io/falcosecurity/falco:0.45.2` | cpu 100m, memory 256Mi | cpu 1, memory 768Mi |
| falco / falcoctl-artifact-follow | DaemonSet | `docker.io/falcosecurity/falcoctl:0.14.3` | - | - |


## Sources

- Helm chart: `falco` 9.2.2 (https://falcosecurity.github.io/charts)
- Upstream: <https://falco.org/>
