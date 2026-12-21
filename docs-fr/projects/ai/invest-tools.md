---
title: "Invest Tools"
description: "Des infolettres Nasdaq-100 et TSX chaque jour de semaine avec les recommandations de Gemini, et des rapports sur les devises, les résultats et les dividendes, à partir de Yahoo Finance."
---

# Invest Tools

Des infolettres Nasdaq-100 et TSX chaque jour de semaine avec les recommandations de Gemini, et des rapports sur les devises, les résultats et les dividendes, à partir de Yahoo Finance.

[:fontawesome-brands-github: Code source ouvert](https://github.com/alexiscarbillet/invest-tools){ .md-button }

`Python 3.11` `Google Gemini AI` `Yahoo Finance API` `GitHub Actions` `Jinja2 HTML` `Nasdaq-100` `S&P/TSX`

## Aperçu du projet

**Invest Tools** est une plateforme personnelle d'information financière, sans serveur, conçue pour les décisions d'investissement quotidiennes. Chaque jour de semaine après la fermeture, des flux **GitHub Actions** planifiés envoient deux infolettres distinctes, l'une pour le **Nasdaq-100** et l'autre pour l'indice composé **S&P/TSX** : les 50 meilleurs titres de l'année et les 20 pires de la journée, analysés par **Google Gemini** pour formuler des recommandations pour la séance suivante. La composition des indices vient de Wikipédia et les cours de Yahoo Finance ; les deux courriels partagent un même gabarit HTML adaptatif. Des rapports sur les devises, les résultats trimestriels et les dividendes mensuels d'une liste de suivi complètent l'ensemble.

## Fonctionnalités et modules

<div class="grid cards" markdown>

-   :fontawesome-solid-table:{ .lg .middle } __Titres à surveiller du Nasdaq-100 et du TSX__

    ---

    Classe chaque titre du **Nasdaq-100** (environ 100) et de l'indice composé **S&P/TSX** (environ 220) chaque jour de semaine : les **50 meilleurs de l'année** et les **20 pires de la journée**, avec les rendements sur 1 semaine, 1 mois et depuis le début de l'année, le mouvement de l'indice lui-même et l'étendue du marché.

-   :fontawesome-solid-bolt:{ .lg .middle } __Conseiller Google Gemini__

    ---

    Analyse les meneurs et les retardataires de chaque indice pour repérer les élans marquants, les rebonds possibles de titres solides survendus et les facteurs de risque, et rédige une liste de vérification concrète pour la séance suivante, avec des modèles de relève et des reprises exponentielles.

-   :fontawesome-solid-money-bill-transfer:{ .lg .middle } __Matrice de devises croisées__

    ---

    Calcule les taux croisés entre l'**EUR**, le **CAD** et l'**USD** avec leurs fourchettes sur 52 semaines et une analyse macroéconomique des banques centrales, ainsi qu'un résumé des résultats sur 5 trimestres (historique SQLite) et un rapport mensuel sur les rendements en dividendes de la liste de suivi.

-   :fontawesome-solid-clock:{ .lg .middle } __Automatisation planifiée sans frais__

    ---

    Une architecture entièrement sans serveur qui s'appuie sur les tâches cron de GitHub Actions, les données publiques de Yahoo Finance et le niveau gratuit de Google AI Studio, pour tourner chaque jour sans frais d'hébergement ni d'API.

</div>

## Architecture

```text
[Cron GitHub Actions (jours de semaine après la fermeture) : Nasdaq-100, puis S&P/TSX]
  ├── 1. Lire la composition de l'indice sur Wikipédia
  ├── 2. Interroger Yahoo Finance (API yfinance : 1 j, 1 sem., 1 mois, depuis janvier)
  ├── 3. Classer les 50 meilleurs de l'année et les 20 pires de la journée
  ├── 4. Analyse par Google Gemini (chaîne de modèles de relève)
  ├── 5. Produire le gabarit HTML adaptatif commun (Jinja2)
  └── 6. Envoyer le résumé par SMTP chiffré (la liste est aussi dans le résumé d'exécution)
```

!!! success "Code source ouvert"

    Le code est public sur GitHub. Les clés d'API et les paramètres de courriel restent dans les secrets de GitHub Actions, jamais dans le dépôt.

    [:fontawesome-brands-github: Voir sur GitHub](https://github.com/alexiscarbillet/invest-tools){ .md-button }
