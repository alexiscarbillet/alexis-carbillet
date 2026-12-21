---
title: "Une sauvegarde n'en est une qu'une fois restaurée"
description: "Des sauvegardes restic chiffrées chaque nuit vers Cloudflare R2 pour un laboratoire Kubernetes maison, des tests de restauration automatiques pour SQLite et PostgreSQL, et une règle de verrouillage qui a cassé les sauvegardes."
date: 2026-12-21
---

# Une sauvegarde n'en est une qu'une fois restaurée

*Décembre 2026 · environ 4 minutes*

L'objectif pour les données du laboratoire maison est simple : perdre au plus une journée, et savoir qu'on peut les restaurer. La première partie a pris une soirée. La deuxième n'est toujours pas terminée, et c'est justement le sujet de cet article.

## Ce qui tourne chaque nuit

- **2 h 45 UTC :** la base de données de K3s et son jeton sont sauvegardés.
- **Avant la sauvegarde :** les bases PostgreSQL sont copiées avec leur propre outil. Une copie des fichiers d'une base en marche n'est pas une sauvegarde.
- **3 h UTC :** restic sauvegarde chaque volume d'application, chiffré, dans un dépôt sur le nœud, puis le copie vers Cloudflare R2.

restic garde 7 instantanés quotidiens, 4 hebdomadaires et 6 mensuels. Tout l'historique occupe environ 2,7 Go des 10 Go gratuits de R2.

Les applications SQLite demandent un détail de plus. Quand un pod s'arrête, un crochet `preStop` reporte le journal d'écriture anticipée dans la base, pour que le fichier sur le disque soit complet. Sinon, la sauvegarde peut saisir une base dont les dernières écritures sont encore dans un fichier séparé.

## Des tests de restauration qui tournent seuls

Une tâche de sauvegarde réussie dit que des fichiers ont été écrits. Elle ne dit rien sur la possibilité de les relire. Deux flux planifiés restaurent donc à partir des sauvegardes et vérifient le résultat :

- **Chaque semaine**, `restic-verify` restaure chaque base SQLite du dernier instantané dans un dossier temporaire et lance `pragma integrity_check` sur chacune. Il a vérifié 10 bases lors de sa première exécution réussie, et 13 depuis l'arrivée des nouvelles applications.
- **Chaque nuit**, `postgres-restore-test` sort la copie la plus récente de chaque base de la dernière sauvegarde, la charge dans un PostgreSQL vide qui tourne dans son propre pod sans port réseau, compte les tables et les lignes, puis efface tout. Les bases en production ne sont jamais contactées.

Quand l'un ou l'autre échoue, une alerte se déclenche, comme pour n'importe quelle panne. La première exécution hebdomadaire, le 6 décembre, a échoué. Celle du 14 décembre a restauré 10 bases.

## Le verrou qui a tout cassé

Pour protéger les sauvegardes contre le vol d'un jeton R2, j'ai ajouté une règle de verrouillage au compartiment : rien ne peut être supprimé pendant 14 jours. C'était logique, et ça a cassé toutes les sauvegardes pendant une journée.

restic doit supprimer ses propres fichiers de verrou à la fin de chaque commande, et le nettoyage de la nuit réécrit l'index. Avec tout le compartiment verrouillé, chaque étape vers R2 échouait et laissait un verrou périmé derrière elle. Le correctif :

- verrouiller seulement les préfixes écrits une fois ou supprimés tard : `data/`, `snapshots/`, `keys/` et `config` ;
- laisser `locks/` et `index/` déverrouillés (l'index peut être reconstruit à partir de `data/`) ;
- garder le verrou plus court que le `--keep-within 15d` de restic, pour que le nettoyage n'essaie jamais de supprimer un fichier verrouillé ;
- lancer `restic unlock` avant chaque tâche, ce qui ne retire que les verrous qui n'ont pas été rafraîchis depuis 30 minutes.

## Ce qui n'est pas encore fait

Un guide de restauration écrit couvre quatre cas : une application, la base PostgreSQL, la base de K3s et le serveur entier. Il commence par un exercice qui restaure une application dans un dossier temporaire et ne change rien.

Cet exercice, et une restauration complète sur une autre machine, n'ont pas encore été faits. D'ici là, l'état honnête est « les données peuvent être relues », pas « le serveur peut être reconstruit ». Les tests automatiques prouvent le premier. Seule une répétition prouve le second.

## Ce que je dirais à une petite équipe

- Testez la restauration selon un horaire, et alertez quand elle échoue, exactement comme pour une sauvegarde ratée.
- Sauvegardez les bases de données avec leurs propres outils de copie, ou assurez-vous que les fichiers sur le disque sont cohérents.
- Lisez comment votre outil de sauvegarde écrit dans le stockage avant d'ajouter l'immuabilité.
- Écrivez le guide de restauration avant d'en avoir besoin, et répétez-le une fois. Cette dernière étape est encore sur ma propre liste.

La configuration des sauvegardes est décrite sur la [page du laboratoire maison](../projects/homelab/index.md).
