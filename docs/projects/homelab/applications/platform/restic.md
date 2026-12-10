---
title: "restic"
description: "Backups of every app volume, kept locally and off-site."
---

# restic

![restic logo](../../../../assets/logos/restic.png){ .platform-logo }

Backups of every app volume, kept locally and off-site.

## Key features

- **Every app volume:** one restic repository on the server, with deduplicated snapshots.
- **Off-site copy:** the same snapshots are copied to Cloudflare R2.
- **Checked automatically:** a workflow reads back a sample of the data, and a missed backup raises an alert and is rerun.

## Deployed resources

Namespace `backups`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| restic-backup / restic | CronJob | `restic/restic:0.20.0` | cpu 100m, memory 128Mi | cpu 500m, memory 512Mi |
| restic-verify / restic | CronWorkflow | `restic/restic:0.20.0` | - | - |

## Sources

- Upstream: <https://restic.net/>
