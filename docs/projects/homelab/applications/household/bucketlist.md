---
title: "Bucket List"
description: "A shared tracker for life goals, experiences and travel destinations."
---

# Bucket List

![Bucket List icon](../../../../assets/app-icons/bucketlist.svg){ .platform-logo }

A shared tracker for life goals, experiences and travel destinations.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Shared list:** every household member can view and manage the whole list.
- **Certificate sign-in:** no passwords: the household client certificate is the account.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| bucketlist / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-bucketlist:sha-d2f9183` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| bucketlist-data | 5Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-bucketlist](https://github.com/alexiscarbillet/homelab-bucketlist)
- Deployed by: `homelab-gitops` (private)
