---
title: "Career"
description: "A roadmap page with shared, server-side progress and certificate-based roles."
---

# Career

![Career icon](../../../../assets/app-icons/career.svg){ .platform-logo }

A roadmap page with shared, server-side progress and certificate-based roles.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Roadmap as data:** the roadmap is one HTML file mounted from the GitOps repository, not part of the app.
- **Roles from certificates:** the client certificate decides who can tick items and who can only read.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| career / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-career-app:sha-def7f0b` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| career-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-career-app](https://github.com/alexiscarbillet/homelab-career-app)
- Deployed by: `homelab-gitops` (private)
