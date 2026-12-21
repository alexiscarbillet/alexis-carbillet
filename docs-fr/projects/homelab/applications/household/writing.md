---
title: "Écriture"
description: "Un livre privé de nos écrits, mis en page par mdBook."
---

# Écriture

![Icône de l'écriture](../../../../assets/app-icons/writing.svg){ .platform-logo }

Un livre privé de nos écrits, mis en page par mdBook.

**Technologies :** `Node.js 24` `mdBook` `OpenTelemetry`

## Fonctionnalités principales

- **Écrire dans VS Code :** les chapitres sont des fichiers Markdown dans un dépôt privé ; un push met le livre à jour en moins de 15 minutes.
- **Un livre, des chapitres en fichiers :** mdBook donne la table des matières, la recherche et une vue de lecture épurée.
- **Les mêmes règles que les autres applications :** connexion par certificat, politique réseau, image épinglée, sans root.

## Comment ça marche

<figure class="diagram-figure" markdown="0">
<svg class="diagram" viewBox="0 0 1090 180" role="img" aria-labelledby="d-t d-d" xmlns="http://www.w3.org/2000/svg">
<title id="d-t">Comment l'application Écriture construit le livre</title><desc id="d-d">Les chapitres écrits dans VS Code sont poussés vers un dépôt privé. Dans le pod d'écriture, une boucle de synchronisation le récupère, mdBook construit le livre et le remplace d'un coup, et Traefik le sert derrière le certificat client.</desc>
<defs><marker id="d-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-headfill" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="d-frame" x="450" y="16" width="400" height="148" rx="14"/>
<text class="d-frame-label" x="466" y="38">pod d'écriture</text>
<rect class="d-box" x="10" y="60" width="170" height="60" rx="10"/>
<text class="d-title" x="95" y="86">VS Code</text>
<text class="d-sub" x="95" y="105">chapitres en Markdown</text>
<rect class="d-box" x="240" y="60" width="180" height="60" rx="10"/>
<text class="d-title" x="330" y="86">Dépôt privé</text>
<text class="d-sub" x="330" y="105">le contenu du livre</text>
<rect class="d-box" x="470" y="60" width="160" height="60" rx="10"/>
<text class="d-title" x="550" y="86">Synchronisation</text>
<text class="d-sub" x="550" y="105">toutes les 15 minutes</text>
<rect class="d-box" x="670" y="60" width="160" height="60" rx="10"/>
<text class="d-title" x="750" y="86">Construction mdBook</text>
<text class="d-sub" x="750" y="105">remplacée d'un coup</text>
<rect class="d-box" x="910" y="60" width="170" height="60" rx="10"/>
<text class="d-title" x="995" y="86">Traefik</text>
<text class="d-sub" x="995" y="105">certificat client</text>
<line class="d-arrow" x1="180" y1="90" x2="240" y2="90" marker-end="url(#d-head)"/>
<text class="d-label" x="210" y="80">git push</text>
<line class="d-arrow" x1="420" y1="90" x2="470" y2="90" marker-end="url(#d-head)"/>
<text class="d-label" x="445" y="80">fetch</text>
<line class="d-arrow" x1="630" y1="90" x2="670" y2="90" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="830" y1="90" x2="910" y2="90" marker-end="url(#d-head)"/>
<text class="d-label" x="870" y="80">sert</text>
</svg>
</figure>

- Le dépôt de l'application (la boucle de synchronisation, mdBook et le serveur) est public ; les écrits restent dans un dépôt privé, lu avec une clé de déploiement en lecture seule.
- Chaque construction remplace la précédente d'un coup : les lecteurs ne voient jamais un livre à moitié construit. Une synchronisation ratée garde le dernier bon livre et déclenche une alerte.

## Ressources déployées

Espace de noms `apps`.

| Charge de travail / conteneur | Type | Image | Demandes | Limites |
| --- | --- | --- | --- | --- |
| writing / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-writing:sha-39705c4` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

Aucun volume : le livre est reconstruit à partir du dépôt de contenu au démarrage du pod.

## Sauvegardes et autoréparation

- Rien à sauvegarder dans la grappe : le dépôt de contenu est la source de vérité.
- Autoréparation : les plantages en boucle et les déploiements bloqués redémarrent la charge de travail.

## Sources

- Dépôt : [homelab-writing](https://github.com/alexiscarbillet/homelab-writing)
- Contenu : un dépôt privé
- Déployé par : `homelab-gitops` (privé)
