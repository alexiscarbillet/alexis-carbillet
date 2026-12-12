---
title: "ntfy"
description: "Push notifications to our phones."
---

# ntfy

![ntfy logo](../../../../assets/logos/ntfy.svg){ .platform-logo }

Push notifications to our phones.

## Key features

- **Alert delivery:** Alertmanager sends warnings and critical alerts as push notifications.
- **Self-hosted:** no third-party notification service.
- **Independent of the server:** it runs on the [Raspberry Pi](../../hardware/raspberry-pi.md), so alerts stay readable when the server is down.
- **Server check:** the Pi sends an urgent notification when the server's heartbeat stops.

## Deployment

Runs on the [Raspberry Pi](../../hardware/raspberry-pi.md), outside the cluster, and is configured by Ansible.

## Sources

- Upstream: <https://ntfy.sh/>
