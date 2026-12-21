---
title: "Exportateurs du Pi"
description: "Les petits services qui transforment le Raspberry Pi, son DNS et son RPV en métriques."
---

# Exportateurs du Pi

![Logo de Prometheus](../../../../assets/logos/prometheus.svg){ .platform-logo }

Les petits services qui transforment le Raspberry Pi, son DNS et son RPV en métriques.

## Fonctionnalités principales

- **node-exporter :** processeur, mémoire, stockage et réseau du Pi.
- **pihole-exporter :** requêtes DNS, requêtes bloquées et usage du cache.
- **wireguard-exporter :** trafic et dernière poignée de main de chaque appareil.
- **La même pile que le serveur :** collecté par [VictoriaMetrics](../platform/victoriametrics.md), avec les mêmes tableaux de bord et alertes.

## Déploiement

Tourne sur le [Raspberry Pi](../../hardware/raspberry-pi.md), hors de la grappe, et est configuré par Ansible.

## Sources

- Projet d'origine : <https://github.com/prometheus/node_exporter>, <https://github.com/eko/pihole-exporter>, <https://github.com/MindFlavor/prometheus_wireguard_exporter>
