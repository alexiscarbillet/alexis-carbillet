---
title: "Inventory"
description: "A catalog of everything we own, physical or virtual, with photos and purchase receipts."
---

# Inventory

![Inventory icon](../../../../assets/app-icons/inventory.svg){ .platform-logo }

A catalog of everything we own, physical or virtual: household goods, eBooks and video games, with photos and the receipts that go with them. It took in the former Library app in December 2026: two copies of the same code became one, and a one-time job moved the library's database and images into it.

**Stack:** `Koillection` `Symfony` `FrankenPHP` `PostgreSQL 18`

## Notes

Based on Koillection (MIT, license kept). Updates from upstream Koillection are merged into the fork.

## Key features

- **Collections:** items with photos, a description and custom metadata, categories and tags; household goods next to eBooks and console games (DS, GBA, GameCube, Switch, PSP, Wii), and collections can nest.
- **Receipts:** purchase receipts stored next to their item, on their own volume, and visible only to the administrator.
- **Roles from the certificate:** the administrator edits; other members of the household can read the catalog.
- **Database dumps:** a CronJob dumps the database before each backup, and a self-healing workflow reruns it if one goes missing.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| inventory / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-inventory` | cpu 50m, memory 256Mi | cpu 1, memory 1Gi |
| inventory-postgres / postgres | Deployment | `ghcr.io/alexiscarbillet/homelab-postgres` | cpu 25m, memory 64Mi | cpu 500m, memory 512Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| inventory-postgres-data | 5Gi | local-path |
| inventory-postgres-dumps | 2Gi | local-path |
| inventory-uploads | 5Gi | local-path |
| inventory-receipts | 2Gi | local-path |

## Backups & self-healing

- `inventory-postgres-dump`: a `pg_dump` CronJob, kept on its own volume.
- Data volumes backed up by restic, and restoring the database is tested regularly.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-inventory](https://github.com/alexiscarbillet/homelab-inventory)
- Deployed by: `homelab-gitops` (private)
