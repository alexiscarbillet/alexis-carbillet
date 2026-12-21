---
title: "ntfy"
description: "Des notifications poussées vers nos téléphones."
---

# ntfy

![Logo de ntfy](../../../../assets/logos/ntfy.svg){ .platform-logo }

Des notifications poussées vers nos téléphones.

## Fonctionnalités principales

- **Livraison des alertes :** Alertmanager envoie les avertissements et les alertes critiques en notifications poussées.
- **Autohébergé :** aucun service de notification tiers.
- **Indépendant du serveur :** il tourne sur le [Raspberry Pi](../../hardware/raspberry-pi.md), pour que les alertes restent lisibles quand le serveur est en panne.
- **Surveillance du serveur :** le Pi envoie une notification urgente quand le signal de vie du serveur s'arrête.

## Déploiement

Tourne sur le [Raspberry Pi](../../hardware/raspberry-pi.md), hors de la grappe, et est configuré par Ansible.

## Sources

- Projet d'origine : <https://ntfy.sh/>
