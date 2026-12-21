---
title: "Des certificats plutôt que des mots de passe"
description: "Comment un laboratoire Kubernetes maison connecte les gens à 19 applications avec des certificats clients, le TLS mutuel dans Traefik et des politiques réseau, sans mot de passe d'application."
date: 2026-12-21
---

# Des certificats plutôt que des mots de passe

*Décembre 2026 · environ 5 minutes*

Notre laboratoire maison fait tourner 19 applications pour deux personnes : recettes, notes, entraînements, journal, plans de voyage. Aucune n'a de page de connexion. Chaque téléphone et chaque portable contient un certificat client personnel, et ce certificat sert de connexion.

## L'idée

Des mots de passe pour 19 applications, c'est 19 formulaires de connexion, 19 endroits où stocker des mots de passe, et 19 occasions de mal gérer les sessions. Un certificat client déplace toute la question à un seul endroit : le mandataire inverse.

Chaque personne reçoit un certificat signé par une autorité de certification familiale qui reste hors ligne. Il porte deux informations :

- le nom, dans le champ `CN`, par exemple `alexis` ;
- le rôle, dans le champ `OU` : `admin` ou `member`.

Le navigateur le présente pendant la poignée de main TLS. Un appareil sans certificat valide ne voit jamais aucune page : la connexion échoue avant le premier échange HTTP. Même un formulaire de connexion serait une surface d'attaque de trop.

## Comment une requête est vérifiée

1. **Traefik vérifie le certificat.** Une option TLS exige un certificat client signé par l'autorité familiale (TLS mutuel). Pas de certificat, pas de connexion.
2. **Traefik écrit l'identité.** Un intergiciel remplace un en-tête de la requête par l'`OU` et le `CN` du certificat vérifié. Ce que le client avait mis dans cet en-tête est jeté.
3. **L'application lit l'en-tête.** Le même petit fichier `identity.js`, présent dans chaque application, en fait un utilisateur, le crée à la première visite et applique les règles propres à l'application. Le crochetage est réservé à l'administrateur. Les cadeaux cachent ceux qui vous sont destinés.

Les certificats d'appareils, comme celui de la sonde de disponibilité, n'ont pas de rôle. Ils peuvent charger une page, ce qui garde les sondes fonctionnelles, mais ne reçoivent aucune donnée.

## Pourquoi on peut faire confiance à l'en-tête

Un en-tête comme `X-Forwarded-Tls-Client-Cert-Info` n'est fiable que si le chemin vers l'application l'est. Si n'importe quel pod de la grappe pouvait joindre le port de l'application, il pourrait envoyer un faux en-tête et se faire passer pour n'importe qui.

Une seule option de la charte, `identity.enabled`, fait donc quatre choses ensemble :

- elle ajoute l'intergiciel Traefik à la route de l'application ;
- elle ajoute une politique réseau : le port de l'application n'accepte que le trafic de Traefik et les sondes de santé du nœud, rien d'autre ;
- elle déplace `/metrics` sur un port séparé que seul l'agent de métriques peut joindre ;
- elle indique à l'application qu'un certificat est obligatoire, ce qui désactive l'identité de remplacement utilisée en développement local.

Activer l'identité sans la politique réseau ne peut pas arriver par accident : les deux viennent avec le même interrupteur.

## Les outils qui peuvent modifier le laboratoire

Les certificats sont dans le navigateur d'un téléphone déverrouillé. Pour lire une recette, c'est suffisant. Pour Argo CD, Argo Workflows et Alertmanager, les trois outils qui peuvent modifier le laboratoire ou faire taire ses alertes, ça ne l'est pas.

Ces trois outils demandent aussi un mot de passe à l'administrateur, vérifié par un petit service de contrôle au moyen du `forwardAuth` de Traefik. Une connexion couvre les trois pendant 12 heures, et cinq essais ratés la bloquent pendant 15 minutes. Un certificat `member` reçoit un 403 de ces outils, quel que soit le mot de passe.

Grafana et Argo CD vont un peu plus loin : ils connectent la personne à partir du certificat (le mandataire d'authentification de Grafana, et le connecteur `authproxy` de Dex dans Argo CD), si bien que les tableaux de bord montrent qui a changé quoi.

## Hors de la maison

Les téléphones joignent le laboratoire par Tailscale. Le serveur n'annonce que sa propre adresse, pas le réseau de la maison, et un DNS partagé envoie les noms `lab.internal` au DNS du laboratoire. La vérification du certificat est la même à la maison et sur les données mobiles.

## Ce que je dirais à une petite équipe

- Placez l'identité en bordure, une seule fois, et transmettez aux applications une identité vérifiée. C'est moins de code que 19 formulaires de connexion.
- Un en-tête de confiance a besoin d'une politique réseau à côté. Livrez-les avec un seul interrupteur.
- Gardez un second facteur pour les quelques outils qui peuvent modifier la production. Lire et modifier demandent des niveaux de preuve différents.
- Gardez un compte d'urgence qui ne dépend pas du mandataire, et sachez où il se trouve.

La configuration des certificats, les politiques réseau et le service de contrôle sont décrits sur la [page du laboratoire maison](../projects/homelab/index.md).
