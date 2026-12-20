---
title: "Notes"
description: "Shared sticky-style notes for the household."
---

# Notes

![Notes icon](../../../../assets/app-icons/notes.svg){ .platform-logo }

Shared sticky-style notes for the household.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Notes:** create, edit and color notes, shared between household members.
- **Markdown:** headings, lists, links, code and task lists, with Write and Preview tabs; ticking a task saves it straight from the card.
- **Inspired by Memos and Kept:** a clean custom project, not a fork.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| notes / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-notes:sha-f8b34c2` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| notes-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-notes](https://github.com/alexiscarbillet/homelab-notes)
- Deployed by: `homelab-gitops` (private)
