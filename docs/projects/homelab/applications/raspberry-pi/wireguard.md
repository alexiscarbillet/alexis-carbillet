---
title: "WireGuard"
description: "A VPN into the home network that does not depend on the cluster."
---

# WireGuard

![WireGuard logo](../../../../assets/logos/wireguard.svg){ .platform-logo }

A VPN into the home network that does not depend on the cluster.

## Key features

- **A way in:** reaches the server when the cluster itself is not answering.
- **Keys only:** each device has its own key pair; there is no password.
- **Light:** part of the Linux kernel, a good fit for a small board.

## Deployment

Runs on the [Raspberry Pi](../../hardware/raspberry-pi.md), outside the cluster, and is configured by Ansible.

## Sources

- Upstream: <https://www.wireguard.com/>
