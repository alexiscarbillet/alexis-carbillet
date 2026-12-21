---
title: "Applications"
description: "Tout ce qui tourne dans le laboratoire maison : les applications du foyer, la plateforme derrière elles et les services du Raspberry Pi."
---

# Applications


Tout ce qui tourne sur la grappe et sur le Raspberry Pi. Chaque page indique ce qui est déployé (images, demandes et limites de ressources, stockage), ses sauvegardes et ses sources.

## Applications du foyer

Conçues pour notre maison, un dépôt chacune.

| Application | Quoi | Technologies |
| --- | --- | --- |
| ![](../../../assets/app-icons/home.svg){ .app-icon } [Accueil du labo](household/home.md) | La page d'accueil : une tuile par application, et les outils de la grappe pour les administrateurs. | Dashy, Vue.js |
| ![](../../../assets/app-icons/recipes.svg){ .app-icon } [Recettes](household/recipes.md) | Notre livre de recettes et notre carte des boissons : suggestions selon un sondage de goûts, recettes selon ce qu'il y a dans le frigo, guide des ingrédients, accords mets-vins et photos. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/inventory.svg){ .app-icon } [Inventaire](household/inventory.md) | Un catalogue de tout ce que nous possédons, physique ou virtuel (biens, livres numériques, jeux vidéo), avec photos et reçus d'achat. | Koillection, Symfony, FrankenPHP |
| ![](../../../assets/app-icons/notes.svg){ .app-icon } [Notes](household/notes.md) | Des notes partagées façon papillons adhésifs pour le foyer. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/journal.svg){ .app-icon } [Journal](household/journal.md) | Un journal privé mensuel et annuel, un par personne. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/resolutions.svg){ .app-icon } [Résolutions](household/resolutions.md) | Les résolutions du Nouvel An à deux : les nôtres, celles de l'autre, et où nous en sommes. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/gifts.svg){ .app-icon } [Cadeaux](household/gifts.md) | Des idées de cadeaux à deux : chacun tient une liste, et aucun ne voit celle de l'autre. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/lockpicking.svg){ .app-icon } [Crochetage](household/lockpicking.md) | Un journal de crochetage : serrures ouvertes avec preuve, entraînement, outils, ceintures et objectif annuel. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/workout.svg){ .app-icon } [Entraînement](household/workout.md) | Un carnet de musculation et de course avec des profils d'équipement pour la maison et le gym. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/cat.svg){ .app-icon } [Compagnie du chat](household/cat.md) | De la compagnie pour le chat : la télé joue des vidéos à bas volume quand personne n'est à la maison. | Node.js 24, node:sqlite, Roku ECP |
| ![](../../../assets/app-icons/bucketlist.svg){ .app-icon } [Liste de rêves](household/bucketlist.md) | Un suivi partagé de buts de vie, d'expériences et de destinations de voyage. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/map.svg){ .app-icon } [Carte de voyages](household/map.md) | Un atlas de voyages : un globe 3D autohébergé pour marquer les pays et les régions visités. | Node.js 24, three.js, globe.gl |
| ![](../../../assets/app-icons/one-chicago.svg){ .app-icon } [One Chicago](household/one-chicago.md) | Un suivi chronologique de Chicago Fire, Chicago P.D., Chicago Med et Chicago Justice, avec un bouton pour lancer l'épisode sur la télé. | Node.js 24, node:sqlite, TVMaze API |
| ![](../../../assets/app-icons/movies.svg){ .app-icon } [Films](household/movies.md) | Les films à voir et les films vus : ce qui joue en salle et en diffusion en continu, nos notes et des suggestions. | Node.js 24, node:sqlite, TMDB API |
| ![](../../../assets/app-icons/series.svg){ .app-icon } [Séries](household/series.md) | Les séries télé : où chacun en est, les nouveaux épisodes, les notes et des suggestions. | Node.js 24, node:sqlite, TMDB API |
| ![](../../../assets/app-icons/podcasts.svg){ .app-icon } [Balados](household/podcasts.md) | Les balados : les épisodes que chacun a écoutés, les nouveaux épisodes, les notes et des suggestions. | Node.js 24, node:sqlite, Apple Podcasts, RSS |
| ![](../../../assets/app-icons/travel.svg){ .app-icon } [Planificateur de voyages](household/travel.md) | Des voyages planifiés ensemble : les lieux sur une carte, un tableau par jour, les hébergements et les billets. | Node.js 24, node:sqlite, cartes SVG |
| ![](../../../assets/app-icons/games.svg){ .app-icon } [Jeux](household/games.md) | Les jeux du foyer dans une seule application, avec un seul compte pour tous. | Node.js 24, node:sqlite, OpenTelemetry |
| ![](../../../assets/app-icons/writing.svg){ .app-icon } [Écriture](household/writing.md) | Un livre privé de nos écrits, mis en page par mdBook. | Node.js 24, mdBook, OpenTelemetry |

## Comment chaque application est déployée

- **Charte :** la charte Helm commune `homelab-app` du dépôt GitOps (la base de données de l'inventaire a la sienne).
- **Image :** construite par GitHub Actions, analysée avec Trivy, publiée sur GHCR sous `sha-<commit>`. Argo CD Image Updater la déploie ; une politique d'admission refuse toute autre étiquette.
- **Connexion :** Traefik vérifie le certificat client et transmet son identité à l'application. Aucun mot de passe, aucune page de connexion.
- **Réseau :** une CiliumNetworkPolicy ne laisse entrer que Traefik et le collecteur de métriques.
- **Exécution :** sans root, système de fichiers racine en lecture seule, toutes les capacités retirées, seccomp `RuntimeDefault`.
- **Télémétrie :** métriques Prometheus sur un port séparé, journaux JSON, traces OpenTelemetry.

## Plateforme

| Composant | Rôle |
| --- | --- |
| [K3s](platform/k3s.md) | La distribution Kubernetes : un seul binaire, un seul nœud pour le plan de contrôle et toutes les charges de travail. |
| [Argo CD](platform/argo-cd.md) | Contrôleur GitOps : tout ce qui est dans la grappe est déclaré dans Git et synchronisé par Argo CD. |
| [Argo Workflows & Events](platform/argo-workflows.md) | Exécute les flux d'autoréparation et les vérifications planifiées. |
| [Cilium](platform/cilium.md) | Réseau eBPF : réseau des pods, remplacement de kube-proxy et politiques réseau. |
| [Traefik](platform/traefik.md) | Contrôleur d'entrée (fourni avec K3s), qui termine le TLS et vérifie les certificats clients. |
| [cert-manager](platform/cert-manager.md) | Émet les certificats TLS du laboratoire à partir d'une autorité interne. |
| [Mandataires nginx mTLS](platform/nginx-mtls-proxies.md) | La connexion par certificat devant les interfaces de la plateforme qui n'en ont pas. |
| [Contrôle d'administration](platform/admin-gate.md) | Un mot de passe en plus du certificat pour les outils d'administration qui peuvent modifier le laboratoire. |
| [Sealed Secrets](platform/sealed-secrets.md) | Des secrets chiffrés qui peuvent vivre dans Git. |
| [VictoriaMetrics](platform/victoriametrics.md) | Stockage et collecte des métriques, et règles d'alerte. |
| [VictoriaLogs](platform/victorialogs.md) | Tous les journaux de conteneurs et les événements Kubernetes, consultables au même endroit. |
| [VictoriaTraces](platform/victoriatraces.md) | Les traces OpenTelemetry de chaque application du foyer. |
| [Exportateurs](platform/exporters.md) | Les métriques du nœud, de la grappe, des points d'accès et des certificats. |
| [Alertmanager](platform/alertmanager.md) | Achemine chaque alerte vers nos téléphones et vers les flux d'autoréparation. |
| [Grafana](platform/grafana.md) | Des tableaux de bord sous forme de code, chargés d'une charte Helm de fichiers JSON. |
| [Trivy Operator](platform/trivy-operator.md) | Analyse chaque image en marche à la recherche de vulnérabilités, de mauvaises configurations et de secrets. |
| [Falco](platform/falco.md) | Détection des menaces à l'exécution à partir des événements du noyau. |
| [Tetragon](platform/tetragon.md) | Observabilité de sécurité eBPF : événements de processus et de fichiers avec le contexte Kubernetes. |
| [restic](platform/restic.md) | Sauvegardes de chaque volume d'application, gardées en local et hors site. |
| [Tailscale](platform/tailscale.md) | L'accès à distance depuis les téléphones, sans ouvrir de port sur le routeur. |

## Raspberry Pi

Des services qui continuent de fonctionner quand le serveur est en panne. Ils tournent directement sur le [Raspberry Pi](../hardware/raspberry-pi.md), hors de la grappe.

| Service | Rôle |
| --- | --- |
| [Pi-hole](raspberry-pi/pi-hole.md) | Le DNS des noms du laboratoire, avec blocage des publicités et des traqueurs pour nos appareils. |
| [Unbound](raspberry-pi/unbound.md) | Le résolveur DNS validant derrière Pi-hole. |
| [WireGuard](raspberry-pi/wireguard.md) | Un RPV vers le réseau de la maison qui ne dépend pas de la grappe. |
| [ntfy](raspberry-pi/ntfy.md) | Des notifications poussées vers nos téléphones, et une alerte quand le serveur ne répond plus. |
| [Exportateurs du Pi](raspberry-pi/exporters.md) | Les petits services qui transforment le Raspberry Pi, son DNS et son RPV en métriques. |
