---
title: "Grafana"
description: "Des tableaux de bord sous forme de code, chargés d'une charte Helm de fichiers JSON."
---

# Grafana

![Logo de Grafana](../../../../assets/logos/grafana.svg){ .platform-logo }

Des tableaux de bord sous forme de code, chargés d'une charte Helm de fichiers JSON.

## Fonctionnalités principales

- **Des tableaux de bord dans Git :** un conteneur auxiliaire charge chaque tableau de bord depuis des ConfigMaps construites par la charte `grafana-dashboards`.
- **Un tableau de bord par application :** requêtes, erreurs et latence tirées des métriques de chaque application, plus des tableaux pour le nœud, Trivy et les certificats.

## Ressources déployées

Espace de noms `observability`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| vmks-grafana / grafana-sc-dashboard | Deployment | `quay.io/kiwigrid/k8s-sidecar:2.14.3` | - | - |
| vmks-grafana / grafana-sc-datasources | Deployment | `quay.io/kiwigrid/k8s-sidecar:2.14.3` | - | - |
| vmks-grafana / grafana | Deployment | `docker.io/grafana/grafana:13.3.1-distroless` | cpu 50m, memory 128Mi | memory 384Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| vmks-grafana | 5Gi | local-path |

## Sources

- Projet d'origine : <https://grafana.com/>
