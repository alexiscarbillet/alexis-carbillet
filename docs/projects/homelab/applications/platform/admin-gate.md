---
title: "Admin gate"
description: "A password on top of the client certificate for the admin tools that can change the lab."
---

# Admin gate

A password on top of the client certificate for the admin tools that can change the lab.

**Stack:** `Node.js 24` `Traefik forwardAuth`

## Why

Every app already asks for a client certificate, but a certificate lives in the browser: an unlocked laptop or phone opens everything. The three tools that can change the lab, [Argo CD](argo-cd.md), [Argo Workflows](argo-workflows.md) and [Alertmanager](alertmanager.md) (silences), now also ask for the admin's password, kept in a password manager that locks on its own. The household apps, Grafana and the logs are unchanged.

## Key features

- **One login for the three tools:** a signed session cookie for the lab's domain, valid 12 hours and tied to the certificate's name.
- **Certificate first:** Traefik verifies the certificate before the gate is asked; a household member's certificate is refused, and the monitoring probe can only read.
- **Small and stateless:** a single Node.js file with no dependencies, run from a ConfigMap on the official Node image; a restart signs nobody out.
- **Brute-force lock:** five wrong passwords in 15 minutes lock the login for 15 minutes.
- **Nothing stored in clear:** only a scrypt hash of the password, sealed with [Sealed Secrets](sealed-secrets.md); logins and failures are logged, never the password.
- **Isolated:** only Traefik may reach it, and it may reach nothing.
- **Tested in CI:** the tests run on every push, and a check makes sure the deployed script matches its source.

## How a request goes through

1. Traefik verifies the client certificate and passes its identity on.
2. Traefik's forwardAuth middleware asks the gate: let through, or not?
3. Without a valid session, a page goes to the login page and comes back after the password; API calls get a 401.

## Deployed resources

Namespace `kube-system`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| admin-gate / gate | Deployment | `node:24-alpine` | cpu 10m, memory 48Mi | memory 128Mi |

## Sources

- Deployed by: `homelab-gitops` (private)
