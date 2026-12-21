---
title: "Unbound"
description: "Le résolveur DNS validant derrière Pi-hole."
---

# Unbound

![Logo d'Unbound](../../../../assets/logos/unbound.svg){ .platform-logo }

Le résolveur DNS validant derrière Pi-hole.

## Fonctionnalités principales

- **DNSSEC :** vérifie la signature de chaque domaine signé et refuse les réponses falsifiées.
- **Cache :** les recherches répétées sont servies depuis la mémoire.
- **Privé :** seul [Pi-hole](pi-hole.md) peut l'interroger.

## Déploiement

Tourne sur le [Raspberry Pi](../../hardware/raspberry-pi.md), hors de la grappe, et est configuré par Ansible.

## Sources

- Projet d'origine : <https://nlnetlabs.nl/projects/unbound/about/>
