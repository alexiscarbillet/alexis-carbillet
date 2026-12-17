---
title: "Gifts"
description: "Gift ideas for two: each keeps a list, and neither sees the other's."
---

# Gifts

![Gifts icon](../../../../assets/app-icons/gifts.svg){ .platform-logo }

Gift ideas written down as they come, all year, so that a birthday or Christmas never starts from a blank page. Each of us keeps a list, for the other or for anyone else, and never sees the other's.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Hidden from each other:** each person reads and writes only their own ideas, and the admin role sees no more. The server enforces it: one of the other person's ideas answers exactly like one that does not exist, and the attempt raises an alert.
- **Idea, bought, given:** three tabs follow an idea from the first thought to the day it was given. Given gifts stay in the list, so the same one is not given twice.
- **For anyone:** an idea is for the other person or for someone else, with a filter by person once the list has ideas for others.
- **Details when needed:** a link, a price, an occasion (birthday, Christmas, anniversary…) and notes. The Bought tab adds up what is bought and not given yet.
- **Nothing leaks out:** no metric counts the ideas and no log line holds them, so the dashboards and logs tell nothing about either list.
- **Names:** each person is shown with a name chosen in the app.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| gifts / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-gifts` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| gifts-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-gifts](https://github.com/alexiscarbillet/homelab-gifts)
- Deployed by: `homelab-gitops` (private)
