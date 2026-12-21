---
title: "Falco"
description: "Détection des menaces à l'exécution à partir des événements du noyau."
---

# Falco

![Logo de Falco](../../../../assets/logos/falco.svg){ .platform-logo }

Détection des menaces à l'exécution à partir des événements du noyau.

## Fonctionnalités principales

- **Règles d'exécution :** des alertes sur un shell dans un conteneur, un accès inattendu à des fichiers et d'autres comportements semblables.
- **Falcosidekick :** transmet les événements à Alertmanager.

## Ressources déployées

Espace de noms `security`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| falco-falcosidekick / falcosidekick | Deployment | `docker.io/falcosecurity/falcosidekick:2.35.1` | cpu 10m, memory 32Mi | memory 96Mi |
| falco / falco | DaemonSet | `docker.io/falcosecurity/falco:0.45.2` | cpu 100m, memory 256Mi | cpu 1, memory 768Mi |
| falco / falcoctl-artifact-follow | DaemonSet | `docker.io/falcosecurity/falcoctl:0.14.3` | - | - |


## Sources

- Charte Helm : `falco` 9.2.2 (https://falcosecurity.github.io/charts)
- Projet d'origine : <https://falco.org/>
