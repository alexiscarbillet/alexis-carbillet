---
title: "Pi exporters"
description: "The small services that turn the Raspberry Pi, its DNS and its VPN into metrics."
---

# Pi exporters

![Prometheus logo](../../../../assets/logos/prometheus.svg){ .platform-logo }

The small services that turn the Raspberry Pi, its DNS and its VPN into metrics.

## Key features

- **node-exporter:** CPU, memory, storage and network of the Pi.
- **pihole-exporter:** DNS queries, blocked requests and cache use.
- **wireguard-exporter:** traffic and last handshake of each device.
- **Same stack as the server:** scraped by [VictoriaMetrics](../platform/victoriametrics.md), with the same dashboards and alerts.

## Deployment

Runs on the [Raspberry Pi](../../hardware/raspberry-pi.md), outside the cluster, and is configured by Ansible.

## Sources

- Upstream: <https://github.com/prometheus/node_exporter>, <https://github.com/eko/pihole-exporter>, <https://github.com/MindFlavor/prometheus_wireguard_exporter>
