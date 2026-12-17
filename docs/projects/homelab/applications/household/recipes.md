---
title: "Recipes"
description: "Our cookbook and drinks list: suggestions from a taste survey, recipes from what is in the fridge, a guide to ingredients and cuts of meat, wine pairings and photos taken while cooking."
---

# Recipes

![Recipes icon](../../../../assets/app-icons/recipes.svg){ .platform-logo }

Our cookbook and drinks list, written for two people who like to try new cuisines and learn new techniques. It replaced an adapted Mealie in December 2026: a smaller app of our own fits better than a large upstream project to keep in step with.

**Stack:** `Node.js 24` `node:sqlite` `OpenTelemetry`

## Key features

- **A collection to start from:** about 1,200 recipes and drinks, kept as JSON files in a private Git repository that the app fetches on a schedule. Most were imported from TheMealDB and TheCocktailDB with a converter that guesses the course, level, diets and techniques, and some were written by hand to cover more cuisines, pastries and breads. Recipes can also be written or edited in the app.
- **Sections:** tabs for recipes, pastries and cakes, bread and drinks, each with its own search and filters. Tags (course, cuisine, kind of dish, main spirit of a cocktail) open the list filtered by them.
- **What is in the fridge:** a shared list of what is in the fridge, with use-by dates, and of what is always in the cupboard. It shows the recipes that can be cooked now, then those missing one or two ingredients, the ones that use food going off soonest first. Ingredient lines are compared word by word, with plurals and synonyms (courgette and zucchini), so amounts and descriptions do not get in the way.
- **Ingredients to discover:** about 260 notes with a tip each: spices, herbs, edible flowers, flours, grains, ferments, vegetables, fruit, nuts, mushrooms and cuts of beef, pork, lamb and poultry, each with the recipes that use it. Every cut of meat comes with a drawing of the animal showing where it is from.
- **Suggestions:** each person answers a short taste survey (cuisines loved or to discover, techniques to learn, how much challenge, weeknight time, ingredients to avoid, drinks). Suggestions for one person or both are scored from it, from the ratings each gave and from what was cooked lately, and each one shows why it was picked.
- **Today:** a recipe, a drink and an ingredient of the day, the same for both, never a recent repeat nor one with an ingredient either person avoids.
- **Drinks and pairings:** cocktails, mocktails, wine, beer, tea, coffee and more, with the glass and garnish. A dish without a drink of its own gets a wine and an alcohol-free suggestion with the reason, and a Pairings tab explains the principles.
- **Cooking:** a serving scaler, ingredients to tick off, and a cook mode with one step at a time in large type that keeps the screen awake.
- **Photos:** pictures taken while cooking, shrunk in the browser before upload, which also drops the camera's location data. The first one becomes the recipe's picture.
- **Per person:** ratings, comments, a "made it" log, favorites and private lists, with names chosen in the app.
- **Certificate sign-in:** the verified client certificate says who is cooking, so there are no passwords.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| recipes / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-recipes` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

| Volume | Size | Storage class |
| --- | --- | --- |
| recipes-data | 5Gi | local-path |

## Backups & self-healing

- Data volume (database and uploaded photos) backed up by restic. The imported collection lives in Git.
- Self-healing: crash loops and stuck rollouts restart the workload. An alert fires when the collection has not been fetched for an hour.

## Sources

- Repository: [homelab-recipes](https://github.com/alexiscarbillet/homelab-recipes)
- Deployed by: `homelab-gitops` (private)
