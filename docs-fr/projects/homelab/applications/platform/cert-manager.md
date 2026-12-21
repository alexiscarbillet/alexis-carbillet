---
title: "cert-manager"
description: "Émet les certificats TLS du laboratoire à partir d'une autorité interne."
---

# cert-manager

![Logo de cert-manager](../../../../assets/logos/cert-manager.svg){ .platform-logo }

Émet les certificats TLS du laboratoire à partir d'une autorité interne.

## Fonctionnalités principales

- **Autorité interne :** une autorité du laboratoire émet les certificats des serveurs ; les certificats clients des personnes et des appareils viennent de la même autorité.
- **Renouvellement :** les certificats se renouvellent automatiquement ; un exportateur et une alerte surveillent leur expiration, et un flux force le renouvellement s'il bloque.

## Ressources déployées

Espace de noms `networking`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| cert-manager / cert-manager-controller | Deployment | `quay.io/jetstack/cert-manager-controller:v1.21.3` | - | - |
| cert-manager-cainjector / cert-manager-cainjector | Deployment | `quay.io/jetstack/cert-manager-cainjector:v1.21.3` | - | - |
| cert-manager-webhook / cert-manager-webhook | Deployment | `quay.io/jetstack/cert-manager-webhook:v1.21.3` | - | - |


## Sources

- Charte Helm : `cert-manager` v1.21.3 (https://charts.jetstack.io)
- Projet d'origine : <https://cert-manager.io/>
