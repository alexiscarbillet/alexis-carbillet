---
title: "Articles"
description: "Notes tirées de l'exploitation d'un laboratoire Kubernetes pour un foyer : connexion par certificat, alertes qui se réparent seules et sauvegardes restaurées chaque semaine."
---

# Articles

Ce que j'ai appris en exploitant un petit laboratoire Kubernetes pour notre foyer. Chaque article décrit ce qui tourne aujourd'hui et ce qui n'est pas encore fait. Toute la configuration est sur la [page du laboratoire maison](../projects/homelab/index.md).

<div class="grid cards" markdown>

-   :fontawesome-solid-id-card:{ .lg .middle } __Des certificats plutôt que des mots de passe__

    ---

    Comment 19 applications savent qui demande sans un seul mot de passe d'application, et pourquoi un en-tête n'est sûr que si un seul service peut joindre l'application.

    [:octicons-arrow-right-24: Lire](certificate-sign-in.md)

-   :fontawesome-solid-kit-medical:{ .lg .middle } __Des alertes qui se réparent seules__

    ---

    95 règles d'alerte, dont 24 lancent une réparation d'elles-mêmes, et ce qui se passe quand la réparation elle-même échoue.

    [:octicons-arrow-right-24: Lire](self-healing-alerts.md)

-   :fontawesome-solid-box-archive:{ .lg .middle } __Une sauvegarde n'en est une qu'une fois restaurée__

    ---

    Des sauvegardes restic chaque nuit vers Cloudflare R2, des tests de restauration qui tournent seuls, et un verrou de compartiment qui a tout cassé pendant une journée.

    [:octicons-arrow-right-24: Lire](tested-backups.md)

</div>
