---
title: "Workout"
description: "A strength and running log with equipment profiles for home and the gym."
---

# Workout

![Workout icon](../../../../assets/app-icons/workout.svg){ .platform-logo }

A strength and running log with equipment profiles for home and the gym.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Per-person log:** one private log per person, signed in by certificate.
- **Equipment profiles:** the exercises offered depend on where the workout happens (home or gym).

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| workout / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-workout:sha-9331fc1` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| workout-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-workout](https://github.com/alexiscarbillet/homelab-workout)
- Deployed by: `homelab-gitops` (private)
