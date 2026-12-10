---
title: "cert-manager"
description: "Issues the lab's TLS certificates from an internal CA."
---

# cert-manager

![cert-manager logo](../../../../assets/logos/cert-manager.svg){ .platform-logo }

Issues the lab's TLS certificates from an internal CA.

## Key features

- **Internal CA:** one lab CA issues server certificates; client certificates for people and devices come from the same CA.
- **Renewal:** certificates renew automatically; an exporter and an alert watch expiry, and a workflow forces renewal if it stalls.

## Deployed resources

Namespace `networking`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| cert-manager / cert-manager-controller | Deployment | `quay.io/jetstack/cert-manager-controller:v1.21.3` | - | - |
| cert-manager-cainjector / cert-manager-cainjector | Deployment | `quay.io/jetstack/cert-manager-cainjector:v1.21.3` | - | - |
| cert-manager-webhook / cert-manager-webhook | Deployment | `quay.io/jetstack/cert-manager-webhook:v1.21.3` | - | - |


## Sources

- Helm chart: `cert-manager` v1.21.3 (https://charts.jetstack.io)
- Upstream: <https://cert-manager.io/>
