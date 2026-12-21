---
title: "Tetragon"
description: "Observabilité de sécurité eBPF : événements de processus et de fichiers avec le contexte Kubernetes."
---

# Tetragon

![Logo de Tetragon](../../../../assets/logos/tetragon.svg){ .platform-logo }

Observabilité de sécurité eBPF : événements de processus et de fichiers avec le contexte Kubernetes.

## Fonctionnalités principales

- **Fichiers sensibles :** une politique de traçage surveille les lectures d'identifiants et de clés ; toute correspondance est une alerte critique.
- **Faible coût :** le filtrage se fait dans le noyau ; seuls les événements correspondants en sortent.

## Ressources déployées

Espace de noms `security`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| tetragon-operator / tetragon-operator | Deployment | `quay.io/cilium/tetragon-operator:v1.8.0` | cpu 10m, memory 64Mi | cpu 500m, memory 128Mi |
| tetragon / export-stdout | DaemonSet | `quay.io/cilium/hubble-export-stdout:v1.1.1` | - | - |
| tetragon / tetragon | DaemonSet | `quay.io/cilium/tetragon:v1.8.0` | cpu 50m, memory 128Mi | cpu 300m, memory 768Mi |


## Sources

- Charte Helm : `tetragon` 1.8.0 (https://helm.cilium.io)
- Projet d'origine : <https://tetragon.io/>
