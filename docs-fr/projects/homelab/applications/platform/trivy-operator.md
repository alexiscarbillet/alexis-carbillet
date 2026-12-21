---
title: "Trivy Operator"
description: "Analyse chaque image en marche à la recherche de vulnérabilités, de mauvaises configurations et de secrets."
---

# Trivy Operator

![Logo de Trivy](../../../../assets/logos/trivy.svg){ .platform-logo }

Analyse chaque image en marche à la recherche de vulnérabilités, de mauvaises configurations et de secrets.

## Fonctionnalités principales

- **Seulement ce qui se corrige :** les vulnérabilités sans correctif publié ne sont pas signalées.
- **Des exceptions révisées :** une règle d'exclusion documentée par CVE acceptée, avec une date pour y revenir.
- **Comptées par image :** le tableau de bord compte chaque image une fois, pas une fois par pod.

## Ressources déployées

Espace de noms `security`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| trivy-operator / trivy-operator | Deployment | `mirror.gcr.io/aquasec/trivy-operator:0.36.1` | cpu 50m, memory 128Mi | memory 512Mi |


## Sources

- Charte Helm : `trivy-operator` 0.38.1 (https://aquasecurity.github.io/helm-charts/)
- Projet d'origine : <https://aquasecurity.github.io/trivy-operator/>
