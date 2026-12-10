---
title: "Games"
description: "The household's games in one app, with one account for all of them."
---

# Games

The household's games in one app, with one account for all of them.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Nine games:** chess puzzles and live games, sudoku, word tiles, crossword, word search, hangman, tic-tac-toe, number target and darts 501.
- **Three languages:** word games in English, French and Spanish.
- **Saved progress:** every board is saved as you play.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| games / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-games:sha-d4de486` | cpu 25m, memory 96Mi | cpu 1, memory 384Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| games-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-games](https://github.com/alexiscarbillet/homelab-games)
- Deployed by: `homelab-gitops` (private)
