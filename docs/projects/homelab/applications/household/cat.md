---
title: "Cat company"
description: "Company for the cat: the TV plays a video at a low volume while nobody is home, then switches off again."
---

# Cat company

![Cat company icon](../../../../assets/app-icons/cat.svg){ .platform-logo }

When we leave the cat alone for the day, this app switches on the living room TV at a low volume, plays videos made for cats, takes breaks, and switches the TV off again when we come back. It can be started on demand or every week at set times.

**Stack:** `Node.js 24` `node:sqlite` `Roku ECP` `OpenTelemetry`

## Key features

- **"I'm leaving" and "I'm back":** one button for a number of hours away, or weekly times that start by themselves.
- **Play and rest:** the TV plays for some minutes, then stays off for some minutes, and again, so the cat is not in front of a screen all day.
- **A list of videos:** YouTube videos, one after the other, the next one opening when one ends.
- **The right volume:** a Roku TV reports no volume and only takes steps, so the app goes down to silence, then up to the cat's level, and sets our own level back before switching off.
- **Out of our way:** it starts only if the TV is off. Once somebody switches the TV off or opens another channel, it leaves the TV alone until the next time.
- **Remembers through restarts:** what it is doing is kept in the database, so a restart never forgets a TV that is on.
- **Tight network access:** the TV's control protocol has no password, so a network policy lets the app reach that one address and nothing else.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| cat / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-cat` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| cat-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-cat](https://github.com/alexiscarbillet/homelab-cat)
- Deployed by: `homelab-gitops` (private)
