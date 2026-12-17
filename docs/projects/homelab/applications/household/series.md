---
title: "Series"
description: "TV series: where each of us is, new episodes, ratings, and suggestions."
---

# Series

![Series icon](../../../../assets/app-icons/series.svg){ .platform-logo }

Which episode were we at? This app remembers the season and episode each of us has reached, tells us when new episodes are out, and suggests the next series. It is the sibling of [Movies](movies.md).

**Stack:** `Node.js 24` `node:sqlite` `TMDB API` `OpenTelemetry`

## Key features

- **One tap per episode:** our list starts with the series that have new episodes, and a button marks the next one as watched.
- **Alone or together:** each person has their own progress. When two people watch a series together, after both agreed, one tap moves both.
- **New episodes every day:** the app checks the series on our lists daily. A finished series comes back when a new season starts.
- **Where to watch:** series on air this week and on streaming services in Canada, with filters for category, new releases and classics.
- **Suggestions with a reason:** plain point scoring on creators, cast, genres and themes, no trained model. Stopping a series counts against what it has in common with others.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| series / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-series` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| series-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload, and so does a catalogue that stops updating.

## Sources

- Repository: [homelab-series](https://github.com/alexiscarbillet/homelab-series)
- Deployed by: `homelab-gitops` (private)
- Series data: [TMDB](https://www.themoviedb.org), with streaming availability from [JustWatch](https://www.justwatch.com). The app uses the TMDB API but is not endorsed or certified by TMDB.
