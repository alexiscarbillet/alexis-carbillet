---
title: "Podcasts"
description: "Podcasts: the episodes each of us has heard, new episodes, ratings, and suggestions."
---

# Podcasts

![Podcasts icon](../../../../assets/app-icons/podcasts.svg){ .platform-logo }

Which podcasts do we follow, and what is new in them? This app keeps the episodes each of us has heard, shows the new ones, and suggests the next podcast. It is the sibling of [Series](series.md) and [Movies](movies.md).

**Stack:** `Node.js 24` `node:sqlite` `Apple Podcasts directory` `RSS` `OpenTelemetry`

## Key features

- **Episode by episode:** a podcast added to a list starts at its latest episode; each episode can be ticked as heard, or the whole back catalogue marked heard in one go.
- **New episodes every day:** the app reads the feed of every podcast on our lists daily and puts those with new episodes first.
- **Charts to discover:** the top podcasts in Canada and France, the top of each genre, and what came out this week; a search finds any other podcast in Apple's directory.
- **Suggestions with a reason:** plain point scoring on hosts, genres, feed keywords and language, no trained model. Stopping a podcast counts against what it has in common with others.
- **Safe feed reading:** feeds come from any host, so the app only fetches public internet addresses, checks every redirect again, and stops at 15 MB.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| podcasts / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-podcasts` | cpu 25m, memory 64Mi | cpu 1500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| podcasts-data | 1Gi | local-path |
| podcasts-artwork | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic; the artwork cache is left out, since the app downloads it again.
- Self-healing: crash loops and stuck rollouts restart the workload, and so do charts that stop updating.

## Sources

- Repository: [homelab-podcasts](https://github.com/alexiscarbillet/homelab-podcasts)
- Deployed by: `homelab-gitops` (private)
- Podcast data: the public [Apple Podcasts](https://podcasts.apple.com) directory and charts, and each podcast's own RSS feed. Not endorsed by Apple.
