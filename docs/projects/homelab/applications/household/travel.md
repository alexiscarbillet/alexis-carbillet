---
title: "Travel planner"
description: "Trips planned together: places on a map, a table for each day, stays, and tickets."
---

# Travel planner

![Travel planner icon](../../../../assets/app-icons/travel.svg){ .platform-logo }

Where are we going, what do we do each day, where do we sleep, and where is that train ticket? This app holds our trips, planned together, from the first idea to the boarding passes. Where [Travel Map](map.md) remembers where we have been, this one plans where we go next.

**Stack:** `Node.js 24` `node:sqlite` `SVG` `Natural Earth` `GeoNames` `OpenTelemetry`

## Key features

- **Ideas and trips:** a trip without dates is an idea, somewhere to go one day; with dates it shows a countdown, and "day 3" while we are there. All of them sit on one world map.
- **A table for each day:** activities with times, places, links, costs and a "done" box, plus the night's stay, or a warning when a night has none. Moving a trip by a week moves its days with it.
- **Route and stays:** the places of a trip in order on the map, with the distance between them; hotels and flats with check-in, check-out, booking reference and link.
- **Tickets:** PDF files and photos of up to 10 MB, attached to the trip, a stay or an activity. The server checks what each file really is and serves it with a strict content policy.
- **No outside service:** the map is drawn from country outlines shipped with the app, and the place search runs on 34,000 cities kept on the server. A pasted Google Maps or OpenStreetMap link gives its coordinates.

## Screenshots

*Made-up demo data on a local copy of the app.*

![A trip to Lisbon and Porto: the days with their stays, times, activities and costs](../../../../assets/images/screenshots/travel-days.png){ loading=lazy }

![The same trip on the map: the route from Lisbon to Sintra and Porto, with distances](../../../../assets/images/screenshots/travel-map.png){ loading=lazy }

## Deployed resources

Namespace `apps`.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| travel / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-travel` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| travel-data | 3Gi | local-path |

## Backups & self-healing

- Database and tickets on one volume, backed up by restic every night.
- Self-healing: crash loops and stuck rollouts restart the workload; an alert warns before the space for tickets runs out.

## Sources

- Repository: [homelab-travel](https://github.com/alexiscarbillet/homelab-travel)
- Deployed by: `homelab-gitops` (private)
- Map: [Natural Earth](https://www.naturalearthdata.com) (public domain). Places: [GeoNames](https://www.geonames.org) (CC BY 4.0).
