---
title: "Travel Map"
description: "A travel atlas: a self-hosted 3D globe to mark countries and regions visited."
---

# Travel Map

![Travel Map icon](../../../../assets/app-icons/map.svg){ .platform-logo }

A travel atlas: a self-hosted 3D globe to mark countries and regions visited.

**Stack:** `Node.js 24` `three.js` `globe.gl` `Vite` `node:sqlite`

## Key features

- **3D globe:** WebGL globe with country and first-level region layers and hover labels.
- **Solo and shared travel:** compare where each of us has been, alone or together.
- **Self-hosted:** map data and textures are served by the app, nothing loads from third-party CDNs.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| map / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-map:sha-9c9c96f` | cpu 50m, memory 96Mi | cpu 500m, memory 384Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| map-data | 2Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-map](https://github.com/alexiscarbillet/homelab-map)
- Deployed by: `homelab-gitops` (private)
