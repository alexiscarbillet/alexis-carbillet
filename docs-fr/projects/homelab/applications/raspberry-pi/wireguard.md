---
title: "WireGuard"
description: "Un RPV vers le réseau de la maison qui ne dépend pas de la grappe."
---

# WireGuard

![Logo de WireGuard](../../../../assets/logos/wireguard.svg){ .platform-logo }

Un RPV vers le réseau de la maison qui ne dépend pas de la grappe.

## Fonctionnalités principales

- **Un accès :** joint le serveur quand la grappe elle-même ne répond plus.
- **Des clés seulement :** chaque appareil a sa propre paire de clés ; il n'y a pas de mot de passe.
- **Léger :** il fait partie du noyau Linux, idéal pour une petite carte.

## Déploiement

Tourne sur le [Raspberry Pi](../../hardware/raspberry-pi.md), hors de la grappe, et est configuré par Ansible.

## Sources

- Projet d'origine : <https://www.wireguard.com/>
