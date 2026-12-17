---
title: "Recipes"
description: "The household recipe manager, a Mealie-based app adapted for the homelab."
---

# Recipes

![Recipes icon](../../../../assets/app-icons/recipes.svg){ .platform-logo }

The household recipe manager, a Mealie-based app adapted for the homelab.

**Stack:** `Mealie` `FastAPI` `Nuxt` `SQLite` `nginx`

## Notes

Upstream code lives in the repository so it can be adapted without publishing a fork of the upstream project. The nginx sidecar is the only way in: the Mealie container itself is not exposed.

## Key features

- **Recipe import:** paste a URL and the recipe, ingredients and steps are parsed into the editor.
- **Adapted editor:** the upstream editor, URL importer and ingredient/tag workflows are changed to fit how we cook.
- **Certificate sign-in:** an nginx sidecar maps the verified client certificate to the user, so there are no passwords.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| recipes / mealie | Deployment | `ghcr.io/alexiscarbillet/homelab-recipes:sha-9d4a6a4` | cpu 50m, memory 256Mi | cpu 1, memory 1Gi |
| recipes / proxy | Deployment | `nginxinc/nginx-unprivileged:1.30-alpine-slim` | cpu 10m, memory 16Mi | memory 64Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| recipes-data | 5Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-recipes](https://github.com/alexiscarbillet/homelab-recipes)
- Deployed by: `homelab-gitops` (private)
