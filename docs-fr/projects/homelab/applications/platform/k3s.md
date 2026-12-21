---
title: "K3s"
description: "La distribution Kubernetes : un seul binaire, un seul nœud pour le plan de contrôle et toutes les charges de travail."
---

# K3s

![Logo de K3s](../../../../assets/logos/k3s.svg){ .platform-logo }

La distribution Kubernetes : un seul binaire, un seul nœud pour le plan de contrôle et toutes les charges de travail.

## Fonctionnalités principales

- **Un seul nœud :** le plan de contrôle et toutes les charges de travail tournent sur le [serveur](../../hardware/server.md).
- **Installé par Ansible :** la version et les options sont dans le dépôt GitOps, comme tout le reste.
- **Des composants fournis réduits au minimum :** flannel et kube-proxy sont désactivés au profit de [Cilium](cilium.md) ; [Traefik](traefik.md), CoreDNS, metrics-server et le stockage local-path viennent avec K3s.

## Ressources déployées

Espace de noms `kube-system`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| k3s | Host service | `v1.37.2+k3s1` | - | - |
| coredns / coredns | Deployment | `rancher/mirrored-coredns-coredns:1.14.7` | - | - |
| metrics-server / metrics-server | Deployment | `rancher/mirrored-metrics-server:v0.9.0` | - | - |
| local-path-provisioner / local-path-provisioner | Deployment | `rancher/local-path-provisioner:v0.0.37` | - | - |

## Sources

- Installé par : `homelab-gitops` rôles Ansible (privé)
- Projet d'origine : <https://k3s.io/>
