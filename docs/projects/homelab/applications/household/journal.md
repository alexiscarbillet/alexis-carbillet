---
title: "Journal"
description: "A private monthly and yearly journal, one per person."
---

# Journal

A private monthly and yearly journal, one per person.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **One journal per person:** each person signs in with their own client certificate and only sees their own entries.
- **Prompts and themes:** prompt templates for the monthly review and a theme per user.
- **Recoverable entries:** deleted entries can be restored.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| journal / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-journal:sha-84a959d` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| journal-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-journal](https://github.com/alexiscarbillet/homelab-journal)
- Deployed by: `homelab-gitops` (private)
