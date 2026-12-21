---
title: "VictoriaMetrics"
description: "Stockage et collecte des métriques, et règles d'alerte."
---

# VictoriaMetrics

![Logo de VictoriaMetrics](../../../../assets/logos/victoriametrics.svg){ .platform-logo .platform-logo--mono }

Stockage et collecte des métriques, et règles d'alerte.

## Fonctionnalités principales

- **Métriques :** VictoriaMetrics à un seul nœud, alimenté par vmagent à partir de chaque pod annoté et des [exportateurs](exporters.md).
- **Règles d'alerte :** vmalert évalue les règles générées et transmet les alertes actives à [Alertmanager](alertmanager.md).
- **Un seul opérateur :** l'opérateur VictoriaMetrics fait aussi tourner [VictoriaLogs](victorialogs.md) et [Alertmanager](alertmanager.md) à partir de la même charte Helm.

## Ressources déployées

Espace de noms `observability`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| victoria-metrics-k8s-stack-victoria-metrics-operator / operator | Deployment | `victoriametrics/operator:v0.75.2` | cpu 25m, memory 64Mi | memory 256Mi |
| vmsingle-vmks / vmsingle | Deployment | `victoriametrics/victoria-metrics:v1.157.0` | cpu 100m, memory 512Mi | memory 2Gi |
| vmagent-vmks / vmagent | Deployment | `victoriametrics/vmagent:v1.157.0` | cpu 50m, memory 128Mi | memory 512Mi |
| vmagent-vmks / config-reloader | Deployment | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |
| vmalert-vmks / vmalert | Deployment | `victoriametrics/vmalert:v1.157.0` | cpu 25m, memory 64Mi | memory 256Mi |
| vmalert-vmks / config-reloader | Deployment | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |
| vmauth-vmks-internal / vmauth | Deployment | `victoriametrics/vmauth:v1.157.0` | cpu 50m, memory 100Mi | cpu 200m, memory 300Mi |
| vmauth-vmks-internal / config-reloader | Deployment | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| vmsingle-vmks | 20Gi | local-path |

## Sources

- Charte Helm : `victoria-metrics-k8s-stack` 0.99.1 (https://victoriametrics.github.io/helm-charts/)
- Projet d'origine : <https://victoriametrics.com/>
