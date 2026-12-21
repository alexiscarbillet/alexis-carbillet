---
title: "Inventaire"
description: "Un catalogue de tout ce que nous possédons, physique ou virtuel, avec photos et reçus d'achat."
---

# Inventaire

![Icône de l'inventaire](../../../../assets/app-icons/inventory.svg){ .platform-logo }

Un catalogue de tout ce que nous possédons, physique ou virtuel : biens de la maison, livres numériques et jeux vidéo, avec des photos et les reçus qui vont avec. Il a absorbé l'ancienne application Bibliothèque en décembre 2026 : deux copies du même code n'en font plus qu'une, et une tâche ponctuelle y a déplacé la base de données et les images de la bibliothèque.

**Technologies :** `Koillection` `Symfony` `FrankenPHP` `PostgreSQL 18`

## Remarques

Basé sur Koillection (licence MIT conservée). Les mises à jour de Koillection sont fusionnées dans la variante.

## Fonctionnalités principales

- **Collections :** des objets avec photos, description et métadonnées sur mesure, catégories et étiquettes ; les biens de la maison côtoient les livres numériques et les jeux de console (DS, GBA, GameCube, Switch, PSP, Wii), et les collections peuvent s'imbriquer.
- **Reçus :** les reçus d'achat sont rangés à côté de leur objet, sur leur propre volume, et seul l'administrateur les voit.
- **Rôles tirés du certificat :** l'administrateur modifie ; les autres membres du foyer peuvent consulter le catalogue.
- **Copies de la base :** une CronJob copie la base de données avant chaque sauvegarde, et un flux d'autoréparation la relance s'il en manque une.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| inventory / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-inventory` | cpu 50m, memory 256Mi | cpu 1, memory 1Gi |
| inventory-postgres / postgres | Deployment | `ghcr.io/alexiscarbillet/homelab-postgres` | cpu 25m, memory 64Mi | cpu 500m, memory 512Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| inventory-postgres-data | 5Gi | local-path |
| inventory-postgres-dumps | 2Gi | local-path |
| inventory-uploads | 5Gi | local-path |
| inventory-receipts | 2Gi | local-path |

## Sauvegardes et autoréparation

- `inventory-postgres-dump` : une CronJob `pg_dump`, gardée sur son propre volume.
- Volumes de données sauvegardés par restic, et la restauration de la base est testée régulièrement.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-inventory](https://github.com/alexiscarbillet/homelab-inventory)
- Déployé par : `homelab-gitops` (privé)
