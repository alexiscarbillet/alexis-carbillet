---
title: "One Chicago"
description: "A chronological watch tracker for Chicago Fire, Chicago P.D. and Chicago Med."
---

# One Chicago

A chronological watch tracker for Chicago Fire, Chicago P.D. and Chicago Med.

**Stack:** `Node.js 24` `node:sqlite` `TVMaze API`

## Notes

Importing our watch history waits for the Raspberry Pi (see Plans).

## Key features

- **One timeline:** episodes of the three shows in airing order, with crossover events kept together.
- **Episode data:** aired episode metadata from TVMaze plus a locally maintained crossover map.
- **Admin reset:** only the admin role can reset progress.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| one-chicago / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-one-chicago:sha-5c70e55` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| one-chicago-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-one-chicago](https://github.com/alexiscarbillet/homelab-one-chicago)
- Deployed by: `homelab-gitops` (private)
