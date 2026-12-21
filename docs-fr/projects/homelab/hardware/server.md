---
title: "Lenovo ThinkCentre M75q-1 Tiny"
description: "L'unique nœud K3s : un mini-PC silencieux et à faible consommation."
---

# Lenovo ThinkCentre M75q-1 Tiny


Toute la grappe tourne sur un Lenovo ThinkCentre M75q-1 Tiny : un PC d'un litre, silencieux la plupart du temps, qui consomme environ 35 W.

## Caractéristiques

| Caractéristique | Valeur |
| --- | --- |
| Processeur | AMD Ryzen 5 PRO 3400GE, 4 cœurs / 8 fils |
| Mémoire | 16 Go |
| Stockage | SSD NVMe de 256 Go (Samsung PM981) |
| Système | Ubuntu Server 26.04 LTS |

## Ce qui tourne ici

Le serveur est l'unique nœud [K3s](../applications/platform/k3s.md) : le plan de contrôle et toutes les charges de travail.

- **Applications du foyer :** [Accueil du labo](../applications/household/home.md), [Recettes](../applications/household/recipes.md), [Inventaire](../applications/household/inventory.md), [Notes](../applications/household/notes.md), [Journal](../applications/household/journal.md), [Résolutions](../applications/household/resolutions.md), [Cadeaux](../applications/household/gifts.md), [Crochetage](../applications/household/lockpicking.md), [Entraînement](../applications/household/workout.md), [Compagnie du chat](../applications/household/cat.md), [Liste de rêves](../applications/household/bucketlist.md), [Carte de voyages](../applications/household/map.md), [One Chicago](../applications/household/one-chicago.md), [Films](../applications/household/movies.md), [Séries](../applications/household/series.md), [Balados](../applications/household/podcasts.md), [Planificateur de voyages](../applications/household/travel.md), [Jeux](../applications/household/games.md) et [Écriture](../applications/household/writing.md).
- **Livraison :** [Argo CD](../applications/platform/argo-cd.md), [Argo Workflows & Events](../applications/platform/argo-workflows.md) et [Sealed Secrets](../applications/platform/sealed-secrets.md).
- **Réseau et identité :** [Cilium](../applications/platform/cilium.md), [Traefik](../applications/platform/traefik.md), [cert-manager](../applications/platform/cert-manager.md) et les [mandataires nginx mTLS](../applications/platform/nginx-mtls-proxies.md).
- **Observabilité :** [VictoriaMetrics](../applications/platform/victoriametrics.md), [VictoriaLogs](../applications/platform/victorialogs.md), [VictoriaTraces](../applications/platform/victoriatraces.md), les [exportateurs](../applications/platform/exporters.md), [Alertmanager](../applications/platform/alertmanager.md) et [Grafana](../applications/platform/grafana.md).
- **Sécurité :** [Trivy Operator](../applications/platform/trivy-operator.md), [Falco](../applications/platform/falco.md) et [Tetragon](../applications/platform/tetragon.md).
- **Sauvegardes :** [restic](../applications/platform/restic.md).

