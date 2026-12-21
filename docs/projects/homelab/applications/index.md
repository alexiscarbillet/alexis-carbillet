---
title: "Applications"
description: "Everything running in the homelab: household apps, the platform behind them and the Raspberry Pi services."
---

# Applications


Everything running on the cluster and on the Raspberry Pi, as of December 2026. Each page lists what is deployed (images, resource requests and limits, storage), its backups and its sources.

## Household apps

Built for our home, one repository each.

| App | What | Stack |
| --- | --- | --- |
| ![](../../../assets/app-icons/home.svg){ .app-icon } [Homepage](household/home.md) | The landing page: a tile for each app, and the cluster tools for admins. | Dashy, Vue.js |
| ![](../../../assets/app-icons/recipes.svg){ .app-icon } [Recipes](household/recipes.md) | Our cookbook and drinks list: suggestions from a taste survey, recipes from what is in the fridge, a guide to ingredients, wine pairings and photos. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/inventory.svg){ .app-icon } [Inventory](household/inventory.md) | A catalog of everything we own, physical or virtual (goods, eBooks, video games), with photos and purchase receipts. | Koillection, Symfony, FrankenPHP |
| ![](../../../assets/app-icons/notes.svg){ .app-icon } [Notes](household/notes.md) | Shared sticky-style notes for the household. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/journal.svg){ .app-icon } [Journal](household/journal.md) | A private monthly and yearly journal, one per person. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/resolutions.svg){ .app-icon } [Resolutions](household/resolutions.md) | New Year resolutions for two: our own, the other's, and how far we are. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/gifts.svg){ .app-icon } [Gifts](household/gifts.md) | Gift ideas for two: each keeps a list, and neither sees the other's. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/lockpicking.svg){ .app-icon } [Lockpicking](household/lockpicking.md) | A lockpicking journal: locks opened with proof, training, tools, belts and a yearly goal. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/workout.svg){ .app-icon } [Workout](household/workout.md) | A strength and running log with equipment profiles for home and the gym. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/cat.svg){ .app-icon } [Cat company](household/cat.md) | Company for the cat: the TV plays videos at a low volume while nobody is home. | Node.js 24, node:sqlite, Roku ECP |
| ![](../../../assets/app-icons/bucketlist.svg){ .app-icon } [Bucket List](household/bucketlist.md) | A shared tracker for life goals, experiences and travel destinations. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/map.svg){ .app-icon } [Travel Map](household/map.md) | A travel atlas: a self-hosted 3D globe to mark countries and regions visited. | Node.js 24, three.js, globe.gl |
| ![](../../../assets/app-icons/one-chicago.svg){ .app-icon } [One Chicago](household/one-chicago.md) | A chronological watch tracker for Chicago Fire, Chicago P.D., Chicago Med and Chicago Justice, with a button to start watching on the TV. | Node.js 24, node:sqlite, TVMaze API |
| ![](../../../assets/app-icons/movies.svg){ .app-icon } [Movies](household/movies.md) | Movies to watch and movies seen: what is in theatres and on streaming, our ratings, and suggestions. | Node.js 24, node:sqlite, TMDB API |
| ![](../../../assets/app-icons/series.svg){ .app-icon } [Series](household/series.md) | TV series: where each of us is, new episodes, ratings, and suggestions. | Node.js 24, node:sqlite, TMDB API |
| ![](../../../assets/app-icons/podcasts.svg){ .app-icon } [Podcasts](household/podcasts.md) | Podcasts: the episodes each of us has heard, new episodes, ratings, and suggestions. | Node.js 24, node:sqlite, Apple Podcasts, RSS |
| ![](../../../assets/app-icons/travel.svg){ .app-icon } [Travel planner](household/travel.md) | Trips planned together: places on a map, a table for each day, stays, and tickets. | Node.js 24, node:sqlite, SVG maps |
| ![](../../../assets/app-icons/games.svg){ .app-icon } [Games](household/games.md) | The household's games in one app, with one account for all of them. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/writing.svg){ .app-icon } [Writing](household/writing.md) | A private book of our writing, rendered by mdBook. | Node.js 24, mdBook, OpenTelemetry |

## How every app is deployed

- **Chart:** the shared `homelab-app` Helm chart in the GitOps repository (the inventory's database has its own).
- **Image:** built by GitHub Actions, scanned with Trivy, published to GHCR as `sha-<commit>`. Argo CD Image Updater rolls it out; an admission policy refuses any other tag.
- **Sign-in:** Traefik verifies the client certificate and passes its identity to the app. No passwords, no login page.
- **Network:** a CiliumNetworkPolicy only lets Traefik and the metrics scraper in.
- **Runtime:** non-root, read-only root filesystem, all capabilities dropped, `RuntimeDefault` seccomp.
- **Telemetry:** Prometheus metrics on a separate port, JSON logs, OpenTelemetry traces.

## Platform

| Component | Role |
| --- | --- |
| [K3s](platform/k3s.md) | The Kubernetes distribution: a single binary, one node for the control plane and every workload. |
| [Argo CD](platform/argo-cd.md) | GitOps controller: everything in the cluster is declared in Git and synced by Argo CD. |
| [Argo Workflows & Events](platform/argo-workflows.md) | Runs the self-healing workflows and the scheduled checks. |
| [Cilium](platform/cilium.md) | eBPF networking: pod network, kube-proxy replacement and network policies. |
| [Traefik](platform/traefik.md) | Ingress controller (bundled with K3s), terminating TLS and verifying client certificates. |
| [cert-manager](platform/cert-manager.md) | Issues the lab's TLS certificates from an internal CA. |
| [nginx mTLS proxies](platform/nginx-mtls-proxies.md) | Certificate sign-in in front of the platform UIs that have none of their own. |
| [Admin gate](platform/admin-gate.md) | A password on top of the certificate for the admin tools that can change the lab. |
| [Sealed Secrets](platform/sealed-secrets.md) | Encrypted secrets that can live in Git. |
| [VictoriaMetrics](platform/victoriametrics.md) | Metrics storage and scraping, and the alert rules. |
| [VictoriaLogs](platform/victorialogs.md) | Every container log and Kubernetes event, searchable in one place. |
| [VictoriaTraces](platform/victoriatraces.md) | OpenTelemetry traces from every household app. |
| [Exporters](platform/exporters.md) | Metrics from the node, the cluster, the endpoints and the certificates. |
| [Alertmanager](platform/alertmanager.md) | Routes every alert to our phones and to the self-healing workflows. |
| [Grafana](platform/grafana.md) | Dashboards as code, loaded from a Helm chart of JSON files. |
| [Trivy Operator](platform/trivy-operator.md) | Scans every running image for vulnerabilities, misconfigurations and secrets. |
| [Falco](platform/falco.md) | Runtime threat detection from kernel events. |
| [Tetragon](platform/tetragon.md) | eBPF security observability: process and file events with Kubernetes context. |
| [restic](platform/restic.md) | Backups of every app volume, kept locally and off-site. |
| [Tailscale](platform/tailscale.md) | Remote access from the phones, without opening a port on the router. |

## Raspberry Pi

Services that keep working when the server is down. They run directly on the [Raspberry Pi](../hardware/raspberry-pi.md), outside the cluster.

| Service | Role |
| --- | --- |
| [Pi-hole](raspberry-pi/pi-hole.md) | DNS for the lab names, with ad and tracker blocking for our devices. |
| [Unbound](raspberry-pi/unbound.md) | The validating DNS resolver behind Pi-hole. |
| [WireGuard](raspberry-pi/wireguard.md) | A VPN into the home network that does not depend on the cluster. |
| [ntfy](raspberry-pi/ntfy.md) | Push notifications to our phones, and an alert when the server stops answering. |
| [Pi exporters](raspberry-pi/exporters.md) | The small services that turn the Raspberry Pi, its DNS and its VPN into metrics. |
