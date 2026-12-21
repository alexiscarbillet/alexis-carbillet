---
title: "Cilium"
description: "Réseau eBPF : réseau des pods, remplacement de kube-proxy et politiques réseau."
---

# Cilium

![Logo de Cilium](../../../../assets/logos/cilium.svg){ .platform-logo }

Réseau eBPF : réseau des pods, remplacement de kube-proxy et politiques réseau.

## Fonctionnalités principales

- **Remplacement de kube-proxy :** les services sont gérés en eBPF.
- **Politiques réseau :** chaque application n'accepte que le trafic de Traefik et du collecteur de métriques ; une politique d'admission refuse les règles plus larges.
- **Hubble :** la visibilité des flux pour déboguer les politiques.

## Ressources déployées

Espace de noms `kube-system`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| cilium-operator / cilium-operator | Deployment | `quay.io/cilium/operator-generic:v1.20.5` | - | - |
| cilium / cilium-agent | DaemonSet | `quay.io/cilium/cilium:v1.20.5` | - | - |
| cilium-envoy / cilium-envoy | DaemonSet | `quay.io/cilium/cilium-envoy:v1.39.6-1794557904-dee711ff0e84b106edd0abcdd71961af1b870359` | - | - |


## Sources

- Charte Helm : `cilium` 1.20.5 (https://helm.cilium.io)
- Projet d'origine : <https://cilium.io/>
