---
title: "Library"
description: "A catalog for our digital media: eBooks and video games, with images, metadata, categories and tags."
---

# Library

![Library icon](../../../../assets/app-icons/library.svg){ .platform-logo }

A catalog for our digital media: eBooks and video games, with images, metadata, categories and tags.

**Stack:** `Koillection` `Symfony` `FrankenPHP` `PostgreSQL 18`

## Notes

Based on Koillection (MIT, license kept). The image runs `apt-get upgrade` at build time, which took it from about 500 Trivy findings to 8.

## Key features

- **Collections:** organized around eBooks and game platforms, each item with images, a description and custom metadata.
- **PostgreSQL:** its own database server, deployed from the shared `postgres` chart, like the [Inventory](inventory.md).
- **Database dumps:** a CronJob dumps the database before each backup, and a self-healing workflow reruns it if one goes missing.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| library / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-library:sha-4178cad` | cpu 50m, memory 256Mi | cpu 1, memory 1Gi |
| library-postgres / postgres | Deployment | `postgres:18-alpine` | cpu 25m, memory 64Mi | cpu 500m, memory 512Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| library-postgres-data | 5Gi | local-path |
| library-postgres-dumps | 2Gi | local-path |
| library-uploads | 5Gi | local-path |

## Backups & self-healing

- `library-postgres-dump`: a `pg_dump` CronJob, kept on its own volume.
- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-library](https://github.com/alexiscarbillet/homelab-library)
- Deployed by: `homelab-gitops` (private)
