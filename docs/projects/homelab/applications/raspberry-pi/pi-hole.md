---
title: "Pi-hole"
description: "DNS for the lab names, with ad and tracker blocking for our devices."
---

# Pi-hole

![Pi-hole logo](../../../../assets/logos/pi-hole.svg){ .platform-logo }

DNS for the lab names, with ad and tracker blocking for our devices.

## Key features

- **Lab names:** answers for every app address, so our devices find them without extra setup.
- **Blocking:** ads and trackers are refused at the DNS level, for every app on the device.
- **Independent of the server:** names keep resolving while the cluster is down or rebooting.
- **Upstream:** every other name goes to [Unbound](unbound.md).

## Deployment

Runs on the [Raspberry Pi](../../hardware/raspberry-pi.md), outside the cluster, and is configured by Ansible.

## Sources

- Upstream: <https://pi-hole.net/>
