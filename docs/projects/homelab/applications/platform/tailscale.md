---
title: "Tailscale"
description: "Remote access to the homelab from the phones, without opening a port on the router."
---

# Tailscale

Remote access to the homelab from the phones, without opening a port on the router.

## Key features

- **No open port:** the server and the phones join a private tailnet; nothing on the home router is exposed.
- **Lab names everywhere:** split DNS sends the lab's own domain to the home DNS, so the apps keep the same address at home and away.
- **Still behind certificates:** the tunnel only carries the traffic; every app still asks for the client certificate.
- **Watched like the rest:** a small exporter turns `tailscale status` into metrics, with a Grafana dashboard and alerts for an unserved route, an expiring device key, a new device or a health warning.

## Deployment

Installed on the server by Ansible, outside the cluster, with its metrics written to the node exporter every minute.

## Sources

- Upstream: <https://tailscale.com/>
