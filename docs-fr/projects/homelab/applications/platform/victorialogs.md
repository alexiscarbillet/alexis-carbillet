---
title: "VictoriaLogs"
description: "Tous les journaux de conteneurs et les événements Kubernetes, consultables au même endroit."
---

# VictoriaLogs

![Logo de VictoriaMetrics](../../../../assets/logos/victoriametrics.svg){ .platform-logo .platform-logo--mono }

Tous les journaux de conteneurs et les événements Kubernetes, consultables au même endroit.

## Fonctionnalités principales

- **Journaux des conteneurs :** vlagent, sur le nœud, envoie la sortie de chaque conteneur, et les journaux JSON des applications sont découpés en champs.
- **Événements Kubernetes :** KENT garde les événements (plantages en boucle, montages ratés, évictions) longtemps après que Kubernetes les a oubliés.
- **Interrogé depuis Grafana :** les journaux côtoient les métriques et les traces dans les mêmes tableaux de bord.

## Ressources déployées

Espace de noms `observability`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| vlsingle-vmks / vlsingle | Deployment | `victoriametrics/victoria-logs:v1.55.0` | cpu 50m, memory 128Mi | memory 768Mi |
| kent-exporter / kent-exporter | Deployment | `staslevchenko/kent:0.4.0` | cpu 25m, memory 48Mi | cpu 150m, memory 128Mi |
| vlagent-vmks / vlagent | DaemonSet | `victoriametrics/vlagent:v1.55.0` | cpu 25m, memory 64Mi | memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| vlsingle-vmks | 15Gi | local-path |

## Sources

- Déployé par la charte `victoria-metrics-k8s-stack`, et KENT par sa propre charte `kent-exporter`
- Projet d'origine : <https://victoriametrics.com/products/victorialogs/>, <https://github.com/lev-stas/KENT>
