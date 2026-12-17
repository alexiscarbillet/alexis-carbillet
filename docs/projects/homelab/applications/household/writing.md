---
title: "Writing"
description: "A private book of our writing, rendered by mdBook."
---

# Writing

![Writing icon](../../../../assets/app-icons/writing.svg){ .platform-logo }

A private book of our writing, rendered by mdBook.

**Stack:** `Node.js 24` `mdBook` `OpenTelemetry`

## Key features

- **Write in VS Code:** chapters are Markdown files in a private repository; a push updates the book within 15 minutes.
- **One book, chapters as files:** mdBook gives the table of contents, search and a clean reading view.
- **Same rules as the other apps:** certificate sign-in, network policy, pinned image, non-root.

## How it works

```mermaid
flowchart LR
  vs[VS Code] -->|git push| content[(private content repository)]
  content -->|fetch| pod
  subgraph pod[writing pod]
    sync[sync loop] --> build[mdBook build]
    build --> web[static server]
  end
  web --> traefik[Traefik + client certificate]
```

- The app repository (the sync loop, mdBook and the server) is public; the writing stays in a private repository, read with a read-only deploy key.
- Each build is switched in atomically, so readers never see a half-built book. A failed sync keeps the last good book and raises an alert.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| writing / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-writing:sha-39705c4` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

No volume: the book is rebuilt from the content repository when the pod starts.

## Backups & self-healing

- Nothing to back up in the cluster: the content repository is the source of truth.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-writing](https://github.com/alexiscarbillet/homelab-writing)
- Content: a private repository
- Deployed by: `homelab-gitops` (private)
