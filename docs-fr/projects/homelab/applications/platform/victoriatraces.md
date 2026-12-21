---
title: "VictoriaTraces"
description: "Les traces OpenTelemetry de chaque application du foyer."
---

# VictoriaTraces

![Logo de VictoriaMetrics](../../../../assets/logos/victoriametrics.svg){ .platform-logo .platform-logo--mono }

Les traces OpenTelemetry de chaque application du foyer.

## Fonctionnalités principales

- **OpenTelemetry :** les applications envoient leurs traces par OTLP.
- **Lues dans Grafana :** les traces côtoient les métriques et les journaux de la même application.

## Ressources déployées

Espace de noms `observability`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| vtsingle / vtsingle | StatefulSet | `victoriametrics/victoria-traces:v0.13.0` | cpu 25m, memory 64Mi | memory 384Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| server-volume-vtsingle-0 | 5Gi | local-path |

## Sources

- Projet d'origine : <https://victoriametrics.com/products/victoriatraces/>
