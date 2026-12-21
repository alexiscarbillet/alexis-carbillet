---
title: "Pi-hole"
description: "Le DNS des noms du laboratoire, avec blocage des publicités et des traqueurs pour nos appareils."
---

# Pi-hole

![Logo de Pi-hole](../../../../assets/logos/pi-hole.svg){ .platform-logo }

Le DNS des noms du laboratoire, avec blocage des publicités et des traqueurs pour nos appareils.

## Fonctionnalités principales

- **Noms du laboratoire :** il répond pour l'adresse de chaque application, pour que nos appareils les trouvent sans configuration de plus.
- **Blocage :** les publicités et les traqueurs sont refusés au niveau du DNS, pour chaque application de l'appareil.
- **Indépendant du serveur :** les noms continuent de se résoudre quand la grappe est en panne ou redémarre.
- **En amont :** tous les autres noms vont à [Unbound](unbound.md).

## Déploiement

Tourne sur le [Raspberry Pi](../../hardware/raspberry-pi.md), hors de la grappe, et est configuré par Ansible.

## Sources

- Projet d'origine : <https://pi-hole.net/>
