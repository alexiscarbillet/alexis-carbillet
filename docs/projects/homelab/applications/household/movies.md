---
title: "Movies"
description: "Movies to watch and movies seen: what is in theatres and on streaming, our ratings, and suggestions."
---

# Movies

![Movies icon](../../../../assets/app-icons/movies.svg){ .platform-logo }

What should we watch tonight? This app lists what is in theatres and on our streaming services, remembers what each of us has seen and liked, and suggests the next one.

**Stack:** `Node.js 24` `node:sqlite` `TMDB API` `OpenTelemetry`

## Key features

- **Where to watch:** movies in theatres and on streaming services in Canada, with filters for category, new releases and classics.
- **Two people, two opinions:** mark a movie as seen alone or together; each person rates and comments only for themselves.
- **Suggestions with a reason:** for one person or for both, "because you liked…". Plain point scoring on directors, cast, genres and themes, no trained model.
- **Comments count:** a small English and French word list reads the tone of a comment and adjusts the suggestions.
- **Daily updates:** the catalogue refreshes itself every day, and posters are served by the app.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| movies / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-movies:sha-f2bbd82` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| movies-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload, and so does a catalogue that stops updating.

## Sources

- Repository: [homelab-movies](https://github.com/alexiscarbillet/homelab-movies)
- Deployed by: `homelab-gitops` (private)
- Movie data: [TMDB](https://www.themoviedb.org), with streaming availability from [JustWatch](https://www.justwatch.com). The app uses the TMDB API but is not endorsed or certified by TMDB.
