---
title: "Exportateurs"
description: "Les petits services qui transforment le nœud, la grappe, les points d'accès et les certificats en métriques."
---

# Exportateurs

![Logo de Prometheus](../../../../assets/logos/prometheus.svg){ .platform-logo }

Les petits services qui transforment le nœud, la grappe, les points d'accès et les certificats en métriques.

## Fonctionnalités principales

- **node-exporter :** processeur, mémoire, disque et réseau du serveur, plus quelques vérifications sur mesure de l'hôte.
- **kube-state-metrics :** l'état de chaque objet Kubernetes : redémarrages, déploiements, tâches.
- **blackbox-exporter :** sonde chaque application en HTTPS, avec et sans certificat client, pour détecter aussi une connexion cassée.
- **x509-certificate-exporter :** l'expiration de chaque certificat de la grappe et des certificats de K3s sur le nœud.

## Ressources déployées

Espace de noms `observability`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| vmks-node-exporter / node-exporter | DaemonSet | `quay.io/prometheus/node-exporter:v1.12.1` | cpu 25m, memory 32Mi | memory 64Mi |
| vmks-kube-state-metrics / kube-state-metrics | Deployment | `registry.k8s.io/kube-state-metrics/kube-state-metrics:v2.20.0` | cpu 20m, memory 48Mi | memory 128Mi |
| blackbox-exporter / blackbox-exporter | Deployment | `quay.io/prometheus/blackbox-exporter:v0.29.1` | cpu 10m, memory 32Mi | memory 64Mi |
| x509-certificate-exporter / x509-certificate-exporter | Deployment | `quay.io/enix/x509-certificate-exporter:4.2.4` | cpu 10m, memory 32Mi | cpu 1, memory 128Mi |
| x509-certificate-exporter-k3s / x509-certificate-exporter | DaemonSet | `quay.io/enix/x509-certificate-exporter:4.2.4` | cpu 5m, memory 16Mi | cpu 1, memory 64Mi |

## Sources

- Projet d'origine : <https://github.com/prometheus/node_exporter>, <https://github.com/kubernetes/kube-state-metrics>, <https://github.com/prometheus/blackbox_exporter>, <https://github.com/enix/x509-certificate-exporter>
