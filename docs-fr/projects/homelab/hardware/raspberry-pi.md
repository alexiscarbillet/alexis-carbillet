---
title: "Raspberry Pi Zero W"
description: "Un petit nœud compagnon pour les services qui ne doivent pas dépendre du serveur."
---

# Raspberry Pi Zero W

Un Raspberry Pi Zero W fait tourner les quelques services qui doivent continuer à fonctionner quand le serveur est en panne ou redémarre. Il consomme moins de 1 W et est configuré par le même dépôt Ansible que le serveur.

## Caractéristiques

| Caractéristique | Valeur |
| --- | --- |
| SoC | Broadcom BCM2835, ARM11 à un cœur, 1 GHz |
| Mémoire | 512 Mo |
| Stockage | carte microSD |
| Connecteurs | mini-HDMI, micro-USB (données et alimentation), GPIO à 40 broches |
| Taille | 65 × 30 mm |
| Système | Raspberry Pi OS Lite |

## Ce qui tourne ici

- **DNS :** [Pi-hole](../applications/raspberry-pi/pi-hole.md) pour les noms du laboratoire et le blocage des publicités, avec [Unbound](../applications/raspberry-pi/unbound.md) comme résolveur validant.
- **Un accès :** [WireGuard](../applications/raspberry-pi/wireguard.md), pour joindre le serveur quand la grappe elle-même ne répond plus.
- **Surveillance :** des [exportateurs](../applications/raspberry-pi/exporters.md), collectés comme ceux du serveur, pour que leurs alertes passent par la même pile d'observabilité.
- **Alertes :** [ntfy](../applications/raspberry-pi/ntfy.md), pour que les alertes déjà envoyées restent lisibles quand le serveur est en panne.
- **Surveillance du serveur :** le serveur envoie un signal de vie régulier ; quand il s'arrête, le Pi envoie l'alerte que le serveur ne peut plus envoyer.
