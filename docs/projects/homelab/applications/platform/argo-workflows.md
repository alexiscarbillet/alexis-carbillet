---
title: "Argo Workflows & Events"
description: "Runs the self-healing workflows, the AI triage and the scheduled checks."
---

# Argo Workflows & Events

![Argo logo](../../../../assets/logos/argo.svg){ .platform-logo }

Runs the self-healing workflows, the AI triage and the scheduled checks.

## Key features

- **Event bindings:** Alertmanager posts alerts to the Argo events API, a WorkflowEventBinding per alert starts its template.
- **Small, pinned image:** every template runs `homelab-kubectl`: kubectl and shell tools only, built in a public repo.
- **Clean-up:** successful pods deleted at once, workflows after 24 h; each run increments a counter used to detect fixes that do not hold.

## Deployed resources

Namespace `argocd`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| argo-workflows-server / argo-server | Deployment | `quay.io/argoproj/argocli:v4.1.7` | cpu 25m, memory 48Mi | memory 128Mi |
| argo-workflows-workflow-controller / controller | Deployment | `quay.io/argoproj/workflow-controller:v4.1.7` | cpu 50m, memory 64Mi | memory 256Mi |


## Sources

- Helm chart: `argo-workflows` 2.0.20 (https://argoproj.github.io/argo-helm)
- Upstream: <https://argoproj.github.io/workflows/>
