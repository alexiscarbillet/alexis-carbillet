---
title: "Lockpicking"
description: "A lockpicking journal: locks opened with proof, training, tools, belts and a yearly goal."
---

# Lockpicking

![Lockpicking icon](../../../../assets/app-icons/lockpicking.svg){ .platform-logo }

A journal for lockpicking as a hobby: the locks opened and the proof, the practice sessions, the tools, and a long plan up the community belt ranking (white, yellow, orange, green, blue, purple, brown, red, black). Only locks I own.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Locks opened, with proof:** the lock, the day, the technique (single pin picking, raking, bypass…), the time it took, the tools used, notes, photos and a video link. The first opening of each lock is marked, and a lock with openings is never deleted, so its proof stays.
- **Training log:** sessions with their length, technique, focus and the locks practised on, and the minutes per month over the last year.
- **Tools:** each pick and tension wrench with what it is best at, and how many openings it was used on.
- **Locks and belts:** the locks owned, wanted and gone, each with its belt and its page on the [LPU Belt Explorer](https://lpubelts.com/).
- **Before buying:** type a model to find it among my locks and wishlist. If it is not there, one click searches the Belt Explorer; the belt read there is saved with the model, so it is known next time. The app itself never calls the internet and ships no belt list.
- **Roadmap:** one goal per year, with a belt to reach and a lock to aim for, ticked when done. The plan itself is private: it is loaded once from the private GitOps repository, then kept in the app.
- **Mine only:** a personal journal. Only my certificate opens it; any other is refused, and the homepage hides its tile.
- **Photos stay small:** the browser shrinks each photo to 2000 px and drops the camera's metadata (place, phone) before sending it.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| lockpicking / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-lockpicking` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| lockpicking-data (database and photos) | 2Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-lockpicking](https://github.com/alexiscarbillet/homelab-lockpicking)
- Deployed by: `homelab-gitops` (private)
