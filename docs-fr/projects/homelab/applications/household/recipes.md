---
title: "Recettes"
description: "Notre livre de recettes et notre carte des boissons : suggestions selon un sondage de goûts, recettes selon ce qu'il y a dans le frigo, guide des ingrédients et des coupes de viande, accords mets-vins et photos prises en cuisinant."
---

# Recettes

![Icône des recettes](../../../../assets/app-icons/recipes.svg){ .platform-logo }

Notre livre de recettes et notre carte des boissons, écrits pour deux personnes qui aiment essayer de nouvelles cuisines et apprendre de nouvelles techniques. L'application a remplacé un Mealie adapté en décembre 2026 : une petite application à nous convient mieux qu'un gros projet externe qu'il faut suivre.

**Technologies :** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Fonctionnalités principales

- **Une collection de départ :** environ 1 200 recettes et boissons, gardées en fichiers JSON dans un dépôt Git privé que l'application récupère selon un horaire. La plupart viennent de TheMealDB et de TheCocktailDB, grâce à un convertisseur qui devine le service, le niveau, les régimes et les techniques ; d'autres ont été écrites à la main pour couvrir plus de cuisines, de pâtisseries et de pains. On peut aussi écrire ou modifier des recettes dans l'application.
- **Sections :** des onglets pour les recettes, les pâtisseries et gâteaux, le pain et les boissons, chacun avec sa recherche et ses filtres. Les étiquettes (service, cuisine, type de plat, alcool principal d'un cocktail) ouvrent la liste filtrée.
- **Ce qu'il y a dans le frigo :** une liste partagée de ce qui est dans le frigo, avec les dates de péremption, et de ce qui est toujours dans le garde-manger. Elle montre les recettes qu'on peut cuisiner tout de suite, puis celles auxquelles il manque un ou deux ingrédients, en commençant par celles qui utilisent ce qui se gâte le plus tôt. Les lignes d'ingrédients sont comparées mot à mot, avec les pluriels et les synonymes (courgette et zucchini), pour que les quantités et les descriptions ne nuisent pas.
- **Des ingrédients à découvrir :** environ 260 fiches avec un conseil chacune : épices, herbes, fleurs comestibles, farines, céréales, fermentations, légumes, fruits, noix, champignons et coupes de bœuf, de porc, d'agneau et de volaille, chacune avec les recettes qui l'utilisent. Chaque coupe de viande vient avec un dessin de l'animal qui montre d'où elle provient.
- **Suggestions :** chaque personne répond à un court sondage de goûts (cuisines aimées ou à découvrir, techniques à apprendre, niveau de défi, temps en semaine, ingrédients à éviter, boissons). Les suggestions pour une personne ou pour les deux sont notées à partir de ce sondage, des notes données par chacun et de ce qui a été cuisiné récemment, et chacune explique pourquoi elle a été choisie.
- **Aujourd'hui :** une recette, une boisson et un ingrédient du jour, les mêmes pour les deux, jamais une répétition récente ni un plat avec un ingrédient que l'un ou l'autre évite.
- **Boissons et accords :** cocktails, mocktails, vin, bière, thé, café et plus, avec le verre et la garniture. Un plat sans boisson à lui reçoit une suggestion de vin et une sans alcool, avec la raison, et un onglet Accords explique les principes.
- **En cuisine :** un ajusteur de portions, des ingrédients à cocher, et un mode cuisine avec une étape à la fois en gros caractères qui garde l'écran allumé.
- **Photos :** des photos prises en cuisinant, réduites dans le navigateur avant l'envoi, ce qui retire aussi les données de localisation de l'appareil photo. La première devient l'image de la recette.
- **Par personne :** notes, commentaires, un journal des plats réalisés, des favoris et des listes privées, avec des noms choisis dans l'application.
- **Connexion par certificat :** le certificat client vérifié dit qui cuisine, donc aucun mot de passe.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| recipes / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-recipes` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Taille | Classe de stockage |
| --- | --- | --- |
| recipes-data | 5Gi | local-path |

## Sauvegardes et autoréparation

- Le volume de données (base de données et photos envoyées) est sauvegardé par restic. La collection importée vit dans Git.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail. Une alerte se déclenche quand la collection n'a pas été récupérée depuis une heure.

## Sources

- Dépôt : [homelab-recipes](https://github.com/alexiscarbillet/homelab-recipes)
- Déployé par : `homelab-gitops` (privé)
