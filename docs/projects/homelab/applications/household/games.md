---
title: "Games"
description: "The household's games in one app, with one account for all of them."
---

# Games

![Games icon](../../../../assets/app-icons/games.svg){ .platform-logo }

The household's games in one app, with one account for all of them.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **Nineteen games:** chess, checkers, four in a row, reversi, sea battle, crazy 8, rami (French rummy), word tiles, tic-tac-toe, word of the day, crossword, word search, hangman, sudoku, nonogram, minesweeper, 2048, number target and solitaire.
- **Two players, two devices:** chess, checkers, four in a row, reversi, sea battle, crazy 8, rami and word tiles can be played against another person, each on their own device, with moves arriving live. All but chess can also be played against the computer.
- **Three languages:** word games in English, French and Spanish.
- **Saved progress:** every board is saved as you play.

## Screenshots

*A local copy of the app, with no games played yet.*

![The games home page: filters by category, the three daily games, then the games to play together](../../../../assets/images/screenshots/games-home.png){ loading=lazy }

## Deployed resources

Namespace `apps`.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| games / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-games:sha-a053259` | cpu 25m, memory 96Mi | cpu 1, memory 384Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| games-data | 1Gi | local-path |

## Backups & self-healing

- Data volume backed up by restic.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-games](https://github.com/alexiscarbillet/homelab-games)
- Deployed by: `homelab-gitops` (private)
