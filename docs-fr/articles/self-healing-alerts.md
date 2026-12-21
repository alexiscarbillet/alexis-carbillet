---
title: "Des alertes qui se réparent seules"
description: "Comment un laboratoire Kubernetes maison transforme des alertes en réparations automatiques avec Argo Workflows, un outil de relève sur le serveur, des garde-fous et des demandes de fusion pour les correctifs qui vont dans Git."
date: 2026-12-21
---

# Des alertes qui se réparent seules

*Décembre 2026 · environ 5 minutes*

Le laboratoire maison compte 95 règles d'alerte, dont 88 ont un guide d'exploitation. Quand l'une se déclenche, mon téléphone vibre grâce à ntfy, un serveur de notifications qui tourne dans la grappe. Pour 24 de ces alertes, une réparation a souvent déjà commencé avant que je lise le message.

## Quelles alertes se réparent, et lesquelles non

Une action d'autoréparation doit pouvoir s'exécuter sans danger à 3 h du matin, sans personne pour surveiller. Cela exclut la plupart des alertes. Voici ce que font les 24 :

| Réparation | Alertes | Ce qu'elle fait |
| --- | --- | --- |
| Redémarrer une charge de travail | 10 | relance un Deployment ou un StatefulSet qui ne répond plus |
| Action sur l'hôte | 5 | redémarre un service du nœud, pris dans une liste fixe |
| Relancer une sauvegarde | 2 | relance la tâche restic de la nuit après un échec |
| Renouveler un certificat | 2 | demande à cert-manager de renouveler un certificat sur le point d'expirer |
| Supprimer un pod | 2 | retire un pod bloqué pour que son contrôleur en crée un nouveau |
| Refaire une copie de base de données | 1 | refait la copie PostgreSQL avant la sauvegarde |
| Libérer de l'espace disque | 1 | fait le ménage sur le disque du nœud, puis retire les pods en échec |
| Synchroniser Argo CD | 1 | synchronise une application qui s'est éloignée de Git |

Les 64 autres qui ont un guide alertent un humain. Chacune a son guide d'exploitation : ce qu'elle signifie, l'impact, les vérifications en lecture seule à faire, et le correctif.

## Comment se déroule une réparation

Les règles d'alerte étiquetées `self_heal="true"` sont envoyées par Alertmanager à Argo Workflows, qui démarre le flux `heal-*` correspondant. Chaque flux suit les mêmes étapes :

1. **Vérifier les paramètres.** L'espace de noms, la charge de travail ou le service doit être dans la liste permise du gabarit, sinon rien ne s'exécute.
2. **Agir.** Une seule action, rien de plus.
3. **Vérifier.** Attendre le résultat : une application synchronisée, un certificat prêt, un pod en marche. Un délai dépassé fait échouer l'exécution.

Chaque exécution est comptée par alerte. Plus de 3 exécutions pour la même alerte en 24 heures déclenchent une alerte à part entière : le correctif ne tient pas, et un humain doit chercher la cause.

Les flux tournent sous un compte de service sans droit d'écriture sur toute la grappe : les droits d'écriture sont accordés espace de noms par espace de noms, et l'autorité de certification n'est jamais touchée. Seule l'action sur l'hôte est privilégiée, et elle ne peut exécuter qu'une liste fixe de commandes `systemctl`.

## Quand c'est le réparateur qui est en panne

Si Argo Workflows lui-même est en panne, l'autoréparation l'est aussi. Les mêmes actions existent donc dans un outil en ligne de commande sur le nœud, `homelab-remediate` :

- `homelab-remediate fix <Alerte>` exécute la même action avec les mêmes listes permises, note l'état avant et après, vérifie le résultat et lance le diagnostic en cas d'échec ;
- `homelab-remediate diagnose <Alerte>` n'exécute que les vérifications en lecture seule : commandes, requêtes de métriques, recherches dans les journaux et panneaux de tableaux de bord ;
- `homelab-remediate doctor` vérifie que l'outil lui-même joint la grappe et les métriques.

Chaque exécution écrit des lignes JSON : une réparation ratée pendant la nuit laisse un compte rendu complet le matin.

## Certains correctifs vont dans Git

Certains problèmes ne se règlent pas par un redémarrage. Quand une application est tuée faute de mémoire, Kubernetes la redémarre déjà. Le vrai correctif est une limite de mémoire plus haute, et dans une grappe GitOps, un `kubectl edit` est annulé par Argo CD en quelques minutes.

Le flux de cette alerte ouvre donc plutôt une demande de fusion dans le dépôt GitOps. Elle augmente la limite de moitié et donne le lien vers le graphique de mémoire. Je compare l'usage de l'application avec sa limite sur une semaine. Si l'application a besoin de plus, je fusionne. Si elle fuit, je ferme la demande et je corrige la fuite.

## Ce que j'ai appris

- **Partir du guide d'exploitation, pas de l'automatisation.** Chaque alerte a d'abord eu un guide avec des vérifications en lecture seule. Seules celles qui ont un correctif banal, sûr et vérifiable ont été automatisées.
- **Compter chaque réparation.** Une boucle de redémarrages pendant la nuit ressemble à un système en santé le matin, jusqu'au jour où ce n'est plus le cas. Les répétitions méritent leur propre alerte.
- **Vérifier, sinon ça n'a pas eu lieu.** Une réparation qui ne vérifie pas son propre résultat n'est que du bruit.
- **Garder une relève hors du système qui répare.** Ce qui répare le reste tombera aussi en panne.

Les règles d'alerte, les tableaux de bord et les flux d'autoréparation sont décrits sur la [page du laboratoire maison](../projects/homelab/index.md).
