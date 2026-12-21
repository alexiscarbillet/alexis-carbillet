---
title: Homelab
description: "A low-power single-node Kubernetes homelab, run entirely with Ansible and GitOps, with self-healing and custom apps."
---

# Homelab

A low-power single-node Kubernetes homelab, run entirely with Ansible and GitOps, with self-healing and 19 custom apps for our household.

## At a glance

| | |
| --- | --- |
| Hardware | One Lenovo ThinkCentre M75q-1 Tiny (Ryzen 5 PRO, 16 GB, NVMe), about 35 W, and a Raspberry Pi Zero W |
| Kubernetes | K3s v1.37.3, single node |
| GitOps | Ansible for the host, Argo CD for everything in the cluster |
| Apps | 19 household apps, certificate sign-in, no passwords |
| Admin tools | Certificate plus a password for the tools that can change the lab ([admin gate](applications/platform/admin-gate.md)) |
| Remote access | Tailscale, with its own metrics, dashboard and alerts |
| Observability | VictoriaMetrics, VictoriaLogs, VictoriaTraces, Grafana, 57 dashboards, 95 alert rules |
| Self-healing | 8 workflows triggered by alerts |
| Backups | restic, local and off-site on Cloudflare R2, checked automatically |

## How it fits together

<figure class="diagram-figure" markdown="0">
<svg class="diagram" viewBox="0 0 1100 500" role="img" aria-labelledby="d-t d-d" xmlns="http://www.w3.org/2000/svg">
<title id="d-t">How the homelab fits together</title><desc id="d-d">Code goes from Git through GitHub Actions and signed images to Argo CD, which deploys to the cluster that Ansible set up. Phones and laptops reach Traefik over Tailscale or Wi-Fi; Traefik checks each client certificate before the 19 household apps. Their metrics, logs and traces feed alert rules that notify our phones through ntfy and start self-healing workflows; restic backs the data volumes up every night, locally and to Cloudflare R2.</desc>
<defs><marker id="d-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-headfill" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="d-frame" x="440" y="180" width="650" height="310" rx="14"/>
<text class="d-frame-label" x="456" y="202">homelab01 · K3s and Cilium on one Lenovo M75q Tiny</text>
<text class="d-lane" x="20" y="24">Delivery</text>
<text class="d-lane" x="20" y="204">Requests</text>
<text class="d-lane" x="20" y="378">Operations</text>
<rect class="d-box" x="20" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="110" y="68">Git repositories</text>
<text class="d-sub" x="110" y="87">one per app, GitOps</text>
<rect class="d-box" x="240" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="330" y="68">GitHub Actions</text>
<text class="d-sub" x="330" y="87">tests, Trivy, signing</text>
<rect class="d-box" x="460" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="550" y="68">ghcr.io</text>
<text class="d-sub" x="550" y="87">signed images</text>
<rect class="d-box" x="680" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="770" y="68">Argo CD</text>
<text class="d-sub" x="770" y="87">checks, then syncs</text>
<rect class="d-box" x="900" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="990" y="68">Ansible</text>
<text class="d-sub" x="990" y="87">the host, K3s, Cilium</text>
<line class="d-arrow" x1="200.0" y1="72.0" x2="240.0" y2="72.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="420.0" y1="72.0" x2="460.0" y2="72.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="640.0" y1="72.0" x2="680.0" y2="72.0" marker-end="url(#d-head)"/>
<rect class="d-box" x="20" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="110" y="246">Phones and laptops</text>
<text class="d-sub" x="110" y="265">a certificate each</text>
<rect class="d-box" x="240" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="330" y="246">Tailscale or Wi-Fi</text>
<text class="d-sub" x="330" y="265">lab DNS</text>
<rect class="d-box" x="460" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="550" y="246">Traefik</text>
<text class="d-sub" x="550" y="265">checks the certificate</text>
<rect class="d-box d-accent" x="680" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="770" y="246">19 household apps</text>
<text class="d-sub" x="770" y="265">admin tools: + password</text>
<rect class="d-box" x="900" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="990" y="246">Data volumes</text>
<text class="d-sub" x="990" y="265">SQLite, PostgreSQL, files</text>
<line class="d-arrow" x1="200.0" y1="250.0" x2="240.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="420.0" y1="250.0" x2="460.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="640.0" y1="250.0" x2="680.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="860.0" y1="250.0" x2="900.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="770" y1="104" x2="770" y2="218" marker-end="url(#d-head)"/>
<text class="d-label" x="804" y="165">deploys</text>
<line class="d-arrow" x1="990" y1="104" x2="990" y2="180" marker-end="url(#d-head)"/>
<rect class="d-box" x="680" y="392" width="180" height="64" rx="10"/>
<text class="d-title" x="770" y="420">Metrics, logs, traces</text>
<text class="d-sub" x="770" y="439">VictoriaMetrics, Logs, Traces</text>
<rect class="d-box" x="460" y="392" width="180" height="64" rx="10"/>
<text class="d-title" x="550" y="420">vmalert, Alertmanager</text>
<text class="d-sub" x="550" y="439">95 alert rules</text>
<rect class="d-box" x="900" y="392" width="180" height="64" rx="10"/>
<text class="d-title" x="990" y="420">restic, every night</text>
<text class="d-sub" x="990" y="439">local and Cloudflare R2</text>
<rect class="d-box" x="240" y="370" width="180" height="50" rx="10"/>
<text class="d-title" x="330" y="391">ntfy</text>
<text class="d-sub" x="330" y="410">alerts on our phones</text>
<rect class="d-box" x="240" y="428" width="180" height="50" rx="10"/>
<text class="d-title" x="330" y="449">Argo Workflows</text>
<text class="d-sub" x="330" y="468">fixes known faults</text>
<line class="d-arrow" x1="770" y1="282" x2="770" y2="392" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="990" y1="282" x2="990" y2="392" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="680.0" y1="424.0" x2="640.0" y2="424.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="460.0" y1="412" x2="420.0" y2="395" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="460.0" y1="436" x2="420.0" y2="453" marker-end="url(#d-head)"/>
</svg>
</figure>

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
- **Certificates, not passwords.** Every person and device has a client certificate; apps read the verified identity. Only the admin tools that can change the lab (Argo CD, Argo Workflows, Alertmanager) also ask for a password, kept in a password manager.
- **Fix the cause, not the symptom.** Automatic fixes are counted, and a fix that keeps running is reported instead of retried.
- **Honest numbers.** Vulnerability counts only include what can be fixed, with written exceptions.
