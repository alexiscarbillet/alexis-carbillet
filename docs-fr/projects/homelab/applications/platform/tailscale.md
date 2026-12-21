---
title: "Tailscale"
description: "L'accès à distance au laboratoire maison depuis les téléphones, sans ouvrir de port sur le routeur."
---

# Tailscale

L'accès à distance au laboratoire maison depuis les téléphones, sans ouvrir de port sur le routeur.

## Fonctionnalités principales

- **Aucun port ouvert :** le serveur et les téléphones rejoignent un réseau Tailscale privé ; rien n'est exposé sur le routeur de la maison.
- **Les noms du labo partout :** un DNS partagé envoie le domaine du laboratoire au DNS de la maison, si bien que les applications gardent la même adresse à la maison et ailleurs.
- **Toujours derrière les certificats :** le tunnel ne fait que transporter le trafic ; chaque application demande encore le certificat client.
- **Surveillé comme le reste :** un petit exportateur transforme `tailscale status` en métriques, avec un tableau de bord Grafana et des alertes pour une route non servie, une clé d'appareil qui expire, un nouvel appareil ou un avertissement de santé.

## Déploiement

Installé sur le serveur par Ansible, hors de la grappe, avec ses métriques écrites dans l'exportateur du nœud chaque minute.

## Sources

- Projet d'origine : <https://tailscale.com/>
