---
title: "One Chicago"
description: "A chronological watch tracker for Chicago Fire, Chicago P.D., Chicago Med and Chicago Justice, with a button to start watching on the TV."
---

# One Chicago

![One Chicago icon](../../../../assets/app-icons/one-chicago.svg){ .platform-logo }

Chicago Fire, Chicago P.D., Chicago Med and Chicago Justice share characters and stories that jump from one show to another. This app puts their episodes in a single watch order, remembers where we are, and opens the next one on the TV.

**Stack:** `Node.js 24` `node:sqlite` `TVMaze API` `Roku ECP`

## Key features

- **One timeline:** episodes of the four shows in airing order, with crossover events kept together.
- **Episode data:** aired episode metadata from TVMaze plus a locally maintained crossover map.
- **Watch on the TV:** one button opens the next episode in Prime Video on the Roku.
- **Progress:** watched episodes per show and overall, shared by the household.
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
