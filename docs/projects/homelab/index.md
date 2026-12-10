---
title: Homelab
description: "A low-power single-node Kubernetes homelab, run entirely with Ansible and GitOps, with self-healing, local AI and custom apps."
---

# Homelab

A low-power single-node Kubernetes homelab, run entirely with Ansible and GitOps, with self-healing, local AI and 11 custom apps for our household.

## At a glance

| | |
| --- | --- |
| Hardware | One Lenovo ThinkCentre M75q-1 Tiny (Ryzen 5 PRO, 16 GB, NVMe), about 35 W, and a Raspberry Pi Zero W |
| Kubernetes | K3s v1.37.2, single node |
| GitOps | Ansible for the host, Argo CD for everything in the cluster |
| Apps | 11 household apps, certificate sign-in, no passwords |
| Observability | VictoriaMetrics, VictoriaLogs, VictoriaTraces, Grafana, 51 alert rules |
| Self-healing | 8 workflows triggered by alerts, plus a local LLM for triage |
| Backups | restic, local and off-site on Cloudflare R2, checked automatically |

<div class="grid cards" markdown>

-   :material-server: __Hardware__

    ---

    The server and the Raspberry Pi: specifications and what runs on each.

    [:octicons-arrow-right-24: Hardware](hardware/index.md)

-   :material-apps: __Applications__

    ---

    One page per app: what it does, what is deployed, backups and sources.

    [:octicons-arrow-right-24: Applications](applications/index.md)

</div>

## Principles

- **Everything in Git.** Ansible for the host, Argo CD for the cluster; manual changes are reverted.
- **No passwords.** Every person and device has a client certificate; apps read the verified identity.
- **Fix the cause, not the symptom.** Automatic fixes are counted, and a fix that keeps running is reported instead of retried.
- **Honest numbers.** Vulnerability counts only include what can be fixed, with written exceptions.
