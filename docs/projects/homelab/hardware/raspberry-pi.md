---
title: "Raspberry Pi Zero W"
description: "A tiny companion node for the services that should not depend on the server."
---

# Raspberry Pi Zero W

A Raspberry Pi Zero W runs the few services that must keep working when the server is down or rebooting. It draws under 1 W and is configured by the same Ansible repository as the server.

## Specifications

| Specification | Value |
| --- | --- |
| SoC | Broadcom BCM2835, 1 GHz single-core ARM11 |
| Memory | 512 MB |
| Storage | microSD card |
| Ports | mini-HDMI, micro-USB (data and power), 40-pin GPIO |
| Size | 65 × 30 mm |
| OS | Raspberry Pi OS Lite |

## What runs here

- **DNS:** [Pi-hole](../applications/raspberry-pi/pi-hole.md) for the lab names and ad blocking, with [Unbound](../applications/raspberry-pi/unbound.md) as a validating resolver.
- **A way in:** [WireGuard](../applications/raspberry-pi/wireguard.md), to reach the server when the cluster itself is not answering.
- **Monitoring:** [exporters](../applications/raspberry-pi/exporters.md), scraped like the server, so their alerts go through the same observability stack.
- **Alerts:** [ntfy](../applications/raspberry-pi/ntfy.md), so the alerts already sent stay readable when the server is down.
- **Server check:** the server sends a regular heartbeat; when it stops, the Pi sends the alert that the server no longer can.
