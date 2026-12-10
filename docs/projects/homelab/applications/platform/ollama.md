---
title: "Ollama"
description: "A local LLM that reads alerts and runbooks and reports what to do."
---

# Ollama

![Ollama logo](../../../../assets/logos/ollama.svg){ .platform-logo .platform-logo--mono }

A local LLM that reads alerts and runbooks and reports what to do.

## Key features

- **Triage:** `homelab-remediate triage` gives the model an alert, its runbook and the current cluster state, read-only, and returns a summary with the next step.
- **Read-only:** the model never runs fixes itself; deterministic workflows do.
- **Trivy pause:** scans are paused while the model answers, so both do not compete for the CPU.

## Deployed resources

Namespace `ai`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| ollama / ollama | Deployment | `ollama/ollama:0.40.21` | cpu 250m, memory 3Gi | cpu 6, memory 4608Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| ollama-models | 10Gi | local-path |

## Sources

- Upstream: <https://ollama.com/>
