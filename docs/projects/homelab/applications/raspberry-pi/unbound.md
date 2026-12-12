---
title: "Unbound"
description: "The validating DNS resolver behind Pi-hole."
---

# Unbound

![Unbound logo](../../../../assets/logos/unbound.svg){ .platform-logo }

The validating DNS resolver behind Pi-hole.

## Key features

- **DNSSEC:** checks the signature of every signed domain and refuses forged answers.
- **Cache:** repeated lookups are answered from memory.
- **Private:** only [Pi-hole](pi-hole.md) can query it.

## Deployment

Runs on the [Raspberry Pi](../../hardware/raspberry-pi.md), outside the cluster, and is configured by Ansible.

## Sources

- Upstream: <https://nlnetlabs.nl/projects/unbound/about/>
