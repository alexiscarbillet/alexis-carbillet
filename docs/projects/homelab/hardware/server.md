---
title: "Lenovo ThinkCentre M75q-1 Tiny"
description: "The single K3s node: a quiet, low-power tiny PC."
---

# Lenovo ThinkCentre M75q-1 Tiny


The whole cluster runs on one Lenovo ThinkCentre M75q-1 Tiny: a 1-litre PC that is silent most of the time and draws about 35 W.

## Specifications

| Specification | Value |
| --- | --- |
| CPU | AMD Ryzen 5 PRO 3400GE, 4 cores / 8 threads |
| Memory | 16 GB |
| Storage | 256 GB NVMe SSD (Samsung PM981) |
| OS | Ubuntu Server 26.04 LTS |

## What runs here

The server is the single [K3s](../applications/platform/k3s.md) node: the control plane and every workload.

- **Household apps:** [Homepage](../applications/household/home.md), [Recipes](../applications/household/recipes.md), [Inventory](../applications/household/inventory.md), [Notes](../applications/household/notes.md), [Journal](../applications/household/journal.md), [Resolutions](../applications/household/resolutions.md), [Gifts](../applications/household/gifts.md), [Lockpicking](../applications/household/lockpicking.md), [Workout](../applications/household/workout.md), [Cat company](../applications/household/cat.md), [Bucket List](../applications/household/bucketlist.md), [Travel Map](../applications/household/map.md), [One Chicago](../applications/household/one-chicago.md), [Movies](../applications/household/movies.md), [Series](../applications/household/series.md), [Podcasts](../applications/household/podcasts.md), [Travel planner](../applications/household/travel.md), [Games](../applications/household/games.md) and [Writing](../applications/household/writing.md).
- **Delivery:** [Argo CD](../applications/platform/argo-cd.md), [Argo Workflows & Events](../applications/platform/argo-workflows.md) and [Sealed Secrets](../applications/platform/sealed-secrets.md).
- **Network and identity:** [Cilium](../applications/platform/cilium.md), [Traefik](../applications/platform/traefik.md), [cert-manager](../applications/platform/cert-manager.md) and the [nginx mTLS proxies](../applications/platform/nginx-mtls-proxies.md).
- **Observability:** [VictoriaMetrics](../applications/platform/victoriametrics.md), [VictoriaLogs](../applications/platform/victorialogs.md), [VictoriaTraces](../applications/platform/victoriatraces.md), the [exporters](../applications/platform/exporters.md), [Alertmanager](../applications/platform/alertmanager.md) and [Grafana](../applications/platform/grafana.md).
- **Security:** [Trivy Operator](../applications/platform/trivy-operator.md), [Falco](../applications/platform/falco.md) and [Tetragon](../applications/platform/tetragon.md).
- **Backups:** [restic](../applications/platform/restic.md).

