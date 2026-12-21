---
title: "Traefik"
description: "Contrôleur d'entrée (fourni avec K3s), qui termine le TLS et vérifie les certificats clients."
---

# Traefik

![Logo de Traefik Proxy](../../../../assets/logos/traefik.svg){ .platform-logo }

Contrôleur d'entrée (fourni avec K3s), qui termine le TLS et vérifie les certificats clients.

## Fonctionnalités principales

- **mTLS partout :** chaque interface exige un certificat client signé par l'autorité du laboratoire.
- **En-têtes d'identité :** le sujet du certificat vérifié est transmis aux applications, qui s'en servent comme compte.
- **Mandataires mTLS :** de petits mandataires nginx placent la même vérification devant les interfaces qui ne savent pas lire ces en-têtes elles-mêmes (Grafana, Argo, VictoriaMetrics).

## Ressources déployées

Espace de noms `kube-system`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| traefik / traefik | Deployment | `rancher/mirrored-library-traefik:3.7.15` | - | - |


## Sources

- Fourni avec K3s, configuré par une HelmChartConfig
- Projet d'origine : <https://traefik.io/>
