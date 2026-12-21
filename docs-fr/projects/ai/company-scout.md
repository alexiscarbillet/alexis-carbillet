---
title: "Company Scout"
description: "Un éclaireur IA hebdomadaire qui lit mon CV, parcourt les sites d'emploi et l'actualité du financement au Canada, et classe avec Google Gemini les 5 meilleures occasions de conseil à temps partiel."
---

# Company Scout

Un éclaireur IA hebdomadaire qui trouve des occasions de conseil à temps partiel auprès de jeunes pousses canadiennes et classe les 5 meilleures selon mon CV.

`Python 3.13` `Google Gemini AI` `GitHub Actions` `GitHub Issues` `API publiques et RSS`

## Aperçu du projet

**Company Scout** cherche un mandat d'appoint d'environ **10 heures par semaine** pour ma société de conseil, auprès de **jeunes pousses canadiennes**. Chaque samedi matin, un flux **GitHub Actions** planifié lit mon CV directement sur ce site, recueille les mandats publiés et l'actualité du financement des jeunes pousses canadiennes, les filtre avec des règles simples, et demande à **Google Gemini** de noter ce qui reste. Les **5 meilleures** deviennent des billets GitHub, chacun avec la raison pour laquelle l'occasion convient et un message prêt à envoyer. Fermer un billet avec une étiquette (postulé, en entrevue, pas intéressé) garantit qu'il ne revient jamais.

## Fonctionnalités principales

<div class="grid cards" markdown>

-   :fontawesome-solid-id-card:{ .lg .middle } __Le CV comme source de vérité__

    ---

    La recherche lit mes pages [CV](../../resume.md) et [services-conseils](../../consulting.md) à chaque exécution : mettre ce site à jour met donc les recommandations à jour. Un petit fichier de préférences ajoute ce qu'un CV ne dit pas : les heures, les clients canadiens, les rôles et les exclusions.

-   :fontawesome-solid-magnifying-glass-dollar:{ .lg .middle } __Mandats publiés et pistes de financement__

    ---

    Deux sortes d'occasions : des mandats **publiés** sur les sites d'emploi (contrat, temps partiel, fractionnel), et des **pistes** : des jeunes pousses canadiennes qui viennent de lever une ronde d'amorçage à série B et auront bientôt besoin d'aide en infonuagique, SRE, sécurité ou IA. Pour les pistes, Gemini rédige un court message au CTO ou au fondateur.

-   :fontawesome-solid-ranking-star:{ .lg .middle } __Un classement en deux étapes__

    ---

    D'abord des filtres gratuits par règles (déjà vu, trop vieux, ni contrat ni temps partiel, fermé au Canada, pas un rôle technique, conflit d'intérêts possible), puis un seul appel à **Gemini** note chaque candidat restant en JSON : adéquation des compétences, stade de l'entreprise, compatibilité avec un temps partiel, client canadien et risque de conflit. La sélection de la semaine garde toujours au moins un mandat publié et une piste.

-   :fontawesome-solid-list-check:{ .lg .middle } __Les billets GitHub comme mémoire__

    ---

    Chaque choix est un billet avec un marqueur caché : rien n'est recommandé deux fois, pas même la même entreprise venue d'une autre source. Les billets marqués *pas intéressé* sont renvoyés à Gemini, qui note ensuite plus bas les occasions semblables.

-   :fontawesome-solid-scale-balanced:{ .lg .middle } __Garde contre les conflits d'intérêts__

    ---

    Tout ce qui pourrait entrer en conflit avec mon emploi est exclu deux fois : par des règles de mots-clés entiers en anglais et en français, et par la propre évaluation du conflit par Gemini. L'outil signale les conflits ; les lever reste une décision humaine.

-   :fontawesome-solid-clock:{ .lg .middle } __Une automatisation sans frais__

    ---

    GitHub Actions, des API officielles et des flux RSS (Hacker News, Himalayas, Remotive, We Work Remotely, BetaKit) et le niveau gratuit de Gemini. Aucun moissonnage, aucun hébergement, aucuns frais. Une source en panne est sautée et signalée, sans jamais bloquer l'exécution.

</div>

## Architecture

```text
[Cron GitHub Actions (samedi matin, Montréal)]
  ├── 1. Lire mes pages CV et services-conseils sur ce site
  ├── 2. Lire les choix passés dans les billets GitHub (ouverts et fermés)
  ├── 3. Récupérer les mandats publiés (API et flux d'emploi) et les pistes (financement au Canada)
  ├── 4. Filtres par règles : déjà vu, âge, contrat ou temps partiel, Canada, rôle technique, conflit
  ├── 5. Notation par Google Gemini (un appel JSON, modèles de relève)
  ├── 6. Sélection de la semaine : les 5 meilleurs, dont au moins un mandat et une piste
  └── 7. Ouvrir un billet GitHub par choix, avec le message ou le texte LinkedIn
```

!!! info "Feuille de route"

    Un résumé hebdomadaire des choix par courriel est prévu au début de 2027, avec d'autres sources canadiennes comme les sites d'emploi des portefeuilles de capital de risque et l'actualité techno québécoise.

!!! note "Dépôt privé"

    Le code est dans un dépôt privé, car il contient mes préférences personnelles et l'historique de mes candidatures.
