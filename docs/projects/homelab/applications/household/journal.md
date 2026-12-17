---
title: "Journal"
description: "A private monthly and yearly journal, one per person."
---

# Journal

![Journal icon](../../../../assets/app-icons/journal.svg){ .platform-logo }

A private monthly and yearly journal, one per person.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **One journal per person:** each person signs in with their own client certificate and only sees their own entries. One of us can also write in the other's journal, at their request.
- **Prompts and themes:** prompt templates for the monthly and yearly reviews, and a theme per user.
- **Questions that change:** each entry starts from the prompts, then its questions can be changed, removed or added, so one month or year can ask different questions from another.
- **Names:** each person is shown with a name chosen in the app.
- **Trash:** deleted entries can be restored for seven days, or deleted for good.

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
