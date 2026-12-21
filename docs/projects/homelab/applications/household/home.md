---
title: "Homepage"
description: "The lab's landing page: one tile for each household app and, for admins, links to the cluster tools."
---

# Homepage

![Homepage icon](../../../../assets/app-icons/home.svg){ .platform-logo }

The page our browsers and phones open first: a tile for each household app, with its own icon, and links to the cluster tools. It is a fork of Dashy with our own catalog.

**Stack:** `Dashy` `Vue.js` `Node.js`

## Key features

- **One tile per app:** every household app, with icons drawn for the lab and kept in the repository.
- **Shaped by the certificate:** the certificate's role reaches the page; a member sees neither the Cluster section nor the tiles of my personal apps, such as Lockpicking.
- **Changed through Git:** the links are baked into the image, and saving from the browser is off. A change is a merge.
- **Makes no outbound request:** status checks and the CORS proxy are off, so the pod never calls anything.
- **Locked down:** read-only root filesystem, no capabilities, no stored data.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| home / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-homepage` | cpu 25m, memory 96Mi | cpu 500m, memory 256Mi |

No volume: the page is static.

## Backups & self-healing

- Nothing to back up: everything is in the image, built from Git.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-homepage](https://github.com/alexiscarbillet/homelab-homepage)
- Deployed by: `homelab-gitops` (private)
- Upstream: [Dashy](https://github.com/Lissy93/dashy) (MIT)
