---
title: "Argo Workflows & Events"
description: "Exécute les flux d'autoréparation et les vérifications planifiées."
---

# Argo Workflows & Events

![Logo d'Argo](../../../../assets/logos/argo.svg){ .platform-logo }

Exécute les flux d'autoréparation et les vérifications planifiées.

## Fonctionnalités principales

- **Liaisons d'événements :** Alertmanager publie les alertes dans l'API d'événements d'Argo, et une WorkflowEventBinding par alerte démarre son gabarit.
- **Une petite image épinglée :** chaque gabarit exécute `homelab-kubectl` : seulement kubectl et des outils shell, construite dans un dépôt public.
- **Nettoyage :** les pods réussis sont supprimés tout de suite, les flux après 24 h ; chaque exécution incrémente un compteur qui sert à repérer les réparations qui ne tiennent pas.

## Ressources déployées

Espace de noms `argocd`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| argo-workflows-server / argo-server | Deployment | `quay.io/argoproj/argocli:v4.1.7` | cpu 25m, memory 48Mi | memory 128Mi |
| argo-workflows-workflow-controller / controller | Deployment | `quay.io/argoproj/workflow-controller:v4.1.7` | cpu 50m, memory 64Mi | memory 256Mi |


## Sources

- Charte Helm : `argo-workflows` 2.0.20 (https://argoproj.github.io/argo-helm)
- Projet d'origine : <https://argoproj.github.io/workflows/>
