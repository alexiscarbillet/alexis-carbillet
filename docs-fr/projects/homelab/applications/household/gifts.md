---
title: "Cadeaux"
description: "Des idées de cadeaux à deux : chacun tient une liste, et aucun ne voit celle de l'autre."
---

# Cadeaux

![Icône des cadeaux](../../../../assets/app-icons/gifts.svg){ .platform-logo }

Des idées de cadeaux notées au fil de l'année, dès qu'elles viennent, pour qu'un anniversaire ou Noël ne parte jamais d'une page blanche. Chacun tient une liste, pour l'autre ou pour quelqu'un d'autre, et ne voit jamais celle de l'autre.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Cachées l'un de l'autre :** chacun lit et écrit seulement ses propres idées, et le rôle d'administrateur n'en voit pas plus. Le serveur l'impose : une idée de l'autre personne répond exactement comme une idée qui n'existe pas, et la tentative déclenche une alerte.
- **Idée, achetée, offerte :** trois onglets suivent une idée de la première pensée jusqu'au jour où elle est offerte. Les cadeaux offerts restent dans la liste, pour ne pas offrir deux fois le même.
- **Pour n'importe qui :** une idée est pour l'autre personne ou pour quelqu'un d'autre, avec un filtre par personne dès que la liste contient des idées pour d'autres.
- **Des détails au besoin :** un lien, un prix, une occasion (anniversaire, Noël, anniversaire de couple…) et des notes. L'onglet Achetées additionne ce qui est acheté et pas encore offert.
- **Rien ne fuit :** aucune métrique ne compte les idées et aucune ligne de journal ne les contient ; les tableaux de bord et les journaux ne disent rien de l'une ou l'autre liste.
- **Noms :** chaque personne est affichée avec un nom choisi dans l'application.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| gifts / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-gifts` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| gifts-data | 1Gi | local-path |

## Sauvegardes et autoréparation

- Volume de données sauvegardé par restic.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-gifts](https://github.com/alexiscarbillet/homelab-gifts)
- Déployé par : `homelab-gitops` (privé)
