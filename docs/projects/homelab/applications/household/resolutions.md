---
title: "Resolutions"
description: "New Year resolutions for two: our own, the other's, and how far we are."
---

# Resolutions

![Resolutions icon](../../../../assets/app-icons/resolutions.svg){ .platform-logo }

New Year resolutions that do not stop at the first week of January. Each of us writes our own resolutions for the year and can read the other's, and the ones that can be counted are tracked through the year.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Yours and theirs:** each person adds, changes and deletes only their own resolutions, and reads the other's.
- **Counted resolutions:** "play ping pong 20 times this year" gets a target, a progress bar and a history. One tap adds today's game; several at once, another day or a note go through a short form.
- **On pace or behind:** each counted resolution shows whether it is ahead of an even pace through the year, or how far behind.
- **Simple ones too:** a resolution without a number is just ticked as achieved.
- **One page per year:** in December, the app opens on next year, ready for new resolutions.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| resolutions / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-resolutions` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| resolutions-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-resolutions](https://github.com/alexiscarbillet/homelab-resolutions)
- Deployed by: `homelab-gitops` (private)
