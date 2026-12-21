---
title: "Alertmanager"
description: "Achemine chaque alerte vers nos téléphones et vers les flux d'autoréparation."
---

# Alertmanager

![Logo de Prometheus](../../../../assets/logos/prometheus.svg){ .platform-logo }

Achemine chaque alerte vers nos téléphones et vers les flux d'autoréparation.

## Fonctionnalités principales

- **Deux destinataires :** des notifications poussées par [ntfy](../raspberry-pi/ntfy.md), et un webhook vers [Argo Events](argo-workflows.md) qui démarre le flux d'autoréparation correspondant.
- **Regroupement :** les alertes liées arrivent en une seule notification plutôt qu'en rafale.
- **Une seule boîte pour la sécurité :** les événements de [Falco](falco.md) y arrivent par Falcosidekick.
- **Connexion par certificat :** l'interface est derrière un [mandataire nginx mTLS](nginx-mtls-proxies.md).

## Ressources déployées

Espace de noms `observability`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| vmalertmanager-vmks / alertmanager | StatefulSet | `prom/alertmanager:v0.35.0` | cpu 25m, memory 64Mi | memory 192Mi |
| vmalertmanager-vmks / config-reloader | StatefulSet | `victoriametrics/operator:config-reloader-v0.75.2` | cpu 10m, memory 25Mi | memory 64Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| storage-alertmanager-0 | 50Mi | local-path |

## Sources

- Déployé par la charte `victoria-metrics-k8s-stack`, voir [VictoriaMetrics](victoriametrics.md)
- Projet d'origine : <https://prometheus.io/docs/alerting/latest/alertmanager/>
