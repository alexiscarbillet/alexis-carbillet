---
title: "Certificates instead of passwords"
description: "How a household Kubernetes homelab signs people in to 19 apps with client certificates, mutual TLS at Traefik and network policies, without app passwords."
date: 2026-12-21
---

# Certificates instead of passwords

*December 2026 · about 5 minutes*

Our homelab runs 19 apps for two people: recipes, notes, workouts, a journal, travel plans. None of them has a login page. Every phone and laptop holds a personal client certificate, and that certificate is the sign-in.

## The idea

Passwords for 19 apps means 19 login forms, 19 password stores, and 19 places to get session handling wrong. A client certificate moves the whole question to one place: the reverse proxy.

Each person gets a certificate signed by a household certificate authority that stays offline. It carries two things:

- the name, in the `CN` field, for example `alexis`;
- the role, in the `OU` field: `admin` or `member`.

The browser presents it during the TLS handshake. A device without a valid certificate never sees a page at all: the connection fails before any HTTP is spoken, so even a login form would be one attack surface too many.

## How a request is checked

1. **Traefik checks the certificate.** A TLS option requires a client certificate signed by the household CA (mutual TLS). No certificate, no connection.
2. **Traefik writes the identity.** A middleware replaces one request header with the verified certificate's `OU` and `CN`. Whatever the client sent in that header is thrown away.
3. **The app reads the header.** The same small `identity.js` file in every app turns it into a user, creates that user on the first visit, and applies the app's own rules. Lockpicking is for the admin only. Gifts hides the presents meant for you.

Device certificates, such as the uptime probe, have no role. They can load a page, so the probes still work, but they get no data.

## Why the header can be trusted

A header like `X-Forwarded-Tls-Client-Cert-Info` is only as trustworthy as the path to the app. If any pod in the cluster could reach the app's port, it could send a forged header and be anyone.

So one chart option, `identity.enabled`, does four things together:

- adds the Traefik middleware to the app's route;
- adds a network policy: the app port accepts traffic from Traefik and the node's health probes, and nothing else;
- moves `/metrics` to a separate port that only the metrics agent can reach;
- tells the app that a certificate is required, which turns off the stand-in identity used for local development.

Turning on identity without the network policy is not possible by accident: they ship as one switch.

## The tools that can change the lab

Certificates sit in the browser of an unlocked phone. For reading a recipe, that is fine. For Argo CD, Argo Workflows and Alertmanager, the three tools that can change or silence the lab, it is not enough.

Those three also ask the admin for a password, checked by a small gate service through Traefik's `forwardAuth`. One login covers all three for 12 hours, and five wrong attempts lock it for 15 minutes. A `member` certificate gets a 403 from these tools whatever the password.

Grafana and Argo CD go one step further: they sign the person in from the certificate (Grafana's auth proxy, and Dex's `authproxy` connector in Argo CD), so the dashboards show who changed what.

## From outside the house

Phones reach the lab over Tailscale. The server advertises only its own address, not the home network, and split DNS sends the `lab.internal` names to the lab's DNS. The certificate check is the same at home and on mobile data.

## What I would tell a small team

- Put identity at the edge, once, and pass a verified identity to the apps. It is less code than 19 login forms.
- A trusted header needs a network policy next to it. Ship them as one switch.
- Keep a second factor for the few tools that can change production. Reading and changing need different levels of proof.
- Keep a break-glass account that does not depend on the proxy, and know where it is.

The certificate setup, network policies and gate are described on the [homelab page](../projects/homelab/index.md).
