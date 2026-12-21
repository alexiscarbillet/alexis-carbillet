---
title: "Laboratoire maison"
description: "Un laboratoire Kubernetes maison à un nœud et à faible consommation, géré entièrement avec Ansible et GitOps, avec autoréparation et applications sur mesure."
---

# Laboratoire maison

Un laboratoire Kubernetes maison à un nœud et à faible consommation, géré entièrement avec Ansible et GitOps, avec autoréparation et 19 applications sur mesure pour notre foyer.

## En bref

| | |
| --- | --- |
| Matériel | Un Lenovo ThinkCentre M75q-1 Tiny (Ryzen 5 PRO, 16 Go, NVMe), environ 35 W, et un Raspberry Pi Zero W |
| Kubernetes | K3s v1.37.3, un seul nœud |
| GitOps | Ansible pour l'hôte, Argo CD pour tout ce qui est dans la grappe |
| Applications | 19 applications pour le foyer, connexion par certificat, aucun mot de passe |
| Outils d'administration | Certificat plus un mot de passe pour les outils qui peuvent modifier le laboratoire ([contrôle d'administration](applications/platform/admin-gate.md)) |
| Accès à distance | Tailscale, avec ses propres métriques, tableau de bord et alertes |
| Observabilité | VictoriaMetrics, VictoriaLogs, VictoriaTraces, Grafana, 57 tableaux de bord, 95 règles d'alerte |
| Autoréparation | 8 flux déclenchés par des alertes |
| Sauvegardes | restic, en local et hors site sur Cloudflare R2, vérifiées automatiquement |

## Comment tout s'assemble

<figure class="diagram-figure" markdown="0">
<svg class="diagram" viewBox="0 0 1100 500" role="img" aria-labelledby="d-t d-d" xmlns="http://www.w3.org/2000/svg">
<title id="d-t">Comment le laboratoire s'assemble</title><desc id="d-d">Le code va de Git à Argo CD en passant par GitHub Actions et des images signées ; Argo CD déploie dans la grappe qu'Ansible a installée. Les téléphones et les portables joignent Traefik par Tailscale ou le Wi-Fi ; Traefik vérifie chaque certificat client avant les 19 applications. Leurs métriques, journaux et traces alimentent des règles d'alerte qui avertissent nos téléphones par ntfy et lancent des flux d'autoréparation ; restic sauvegarde les volumes de données chaque nuit, en local et vers Cloudflare R2.</desc>
<defs><marker id="d-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-headfill" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="d-frame" x="440" y="180" width="650" height="310" rx="14"/>
<text class="d-frame-label" x="456" y="202">homelab01 · K3s et Cilium sur un Lenovo M75q Tiny</text>
<text class="d-lane" x="20" y="24">Livraison</text>
<text class="d-lane" x="20" y="204">Requêtes</text>
<text class="d-lane" x="20" y="378">Exploitation</text>
<rect class="d-box" x="20" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="110" y="68">Dépôts Git</text>
<text class="d-sub" x="110" y="87">un par application, GitOps</text>
<rect class="d-box" x="240" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="330" y="68">GitHub Actions</text>
<text class="d-sub" x="330" y="87">tests, Trivy, signature</text>
<rect class="d-box" x="460" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="550" y="68">ghcr.io</text>
<text class="d-sub" x="550" y="87">images signées</text>
<rect class="d-box" x="680" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="770" y="68">Argo CD</text>
<text class="d-sub" x="770" y="87">vérifie, puis synchronise</text>
<rect class="d-box" x="900" y="40" width="180" height="64" rx="10"/>
<text class="d-title" x="990" y="68">Ansible</text>
<text class="d-sub" x="990" y="87">l'hôte, K3s, Cilium</text>
<line class="d-arrow" x1="200.0" y1="72.0" x2="240.0" y2="72.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="420.0" y1="72.0" x2="460.0" y2="72.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="640.0" y1="72.0" x2="680.0" y2="72.0" marker-end="url(#d-head)"/>
<rect class="d-box" x="20" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="110" y="246">Téléphones et portables</text>
<text class="d-sub" x="110" y="265">un certificat chacun</text>
<rect class="d-box" x="240" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="330" y="246">Tailscale ou Wi-Fi</text>
<text class="d-sub" x="330" y="265">DNS du labo</text>
<rect class="d-box" x="460" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="550" y="246">Traefik</text>
<text class="d-sub" x="550" y="265">vérifie le certificat</text>
<rect class="d-box d-accent" x="680" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="770" y="246">19 applications</text>
<text class="d-sub" x="770" y="265">outils d'admin : + mot de passe</text>
<rect class="d-box" x="900" y="218" width="180" height="64" rx="10"/>
<text class="d-title" x="990" y="246">Volumes de données</text>
<text class="d-sub" x="990" y="265">SQLite, PostgreSQL, fichiers</text>
<line class="d-arrow" x1="200.0" y1="250.0" x2="240.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="420.0" y1="250.0" x2="460.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="640.0" y1="250.0" x2="680.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="860.0" y1="250.0" x2="900.0" y2="250.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="770" y1="104" x2="770" y2="218" marker-end="url(#d-head)"/>
<text class="d-label" x="804" y="165">déploie</text>
<line class="d-arrow" x1="990" y1="104" x2="990" y2="180" marker-end="url(#d-head)"/>
<rect class="d-box" x="680" y="392" width="180" height="64" rx="10"/>
<text class="d-title" x="770" y="420">Métriques, journaux, traces</text>
<text class="d-sub" x="770" y="439">VictoriaMetrics, Logs, Traces</text>
<rect class="d-box" x="460" y="392" width="180" height="64" rx="10"/>
<text class="d-title" x="550" y="420">vmalert, Alertmanager</text>
<text class="d-sub" x="550" y="439">95 règles d'alerte</text>
<rect class="d-box" x="900" y="392" width="180" height="64" rx="10"/>
<text class="d-title" x="990" y="420">restic, chaque nuit</text>
<text class="d-sub" x="990" y="439">local et Cloudflare R2</text>
<rect class="d-box" x="240" y="370" width="180" height="50" rx="10"/>
<text class="d-title" x="330" y="391">ntfy</text>
<text class="d-sub" x="330" y="410">alertes sur nos téléphones</text>
<rect class="d-box" x="240" y="428" width="180" height="50" rx="10"/>
<text class="d-title" x="330" y="449">Argo Workflows</text>
<text class="d-sub" x="330" y="468">répare les pannes connues</text>
<line class="d-arrow" x1="770" y1="282" x2="770" y2="392" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="990" y1="282" x2="990" y2="392" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="680.0" y1="424.0" x2="640.0" y2="424.0" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="460.0" y1="412" x2="420.0" y2="395" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="460.0" y1="436" x2="420.0" y2="453" marker-end="url(#d-head)"/>
</svg>
</figure>

<div class="grid cards" markdown>

-   :material-server: __Matériel__

    ---

    Le serveur et le Raspberry Pi : caractéristiques et ce qui tourne sur chacun.

    [:octicons-arrow-right-24: Matériel](hardware/index.md)

-   :material-apps: __Applications__

    ---

    Une page par application : ce qu'elle fait, ce qui est déployé, les sauvegardes et les sources.

    [:octicons-arrow-right-24: Applications](applications/index.md)

</div>

## Principes

- **Tout dans Git.** Ansible pour l'hôte, Argo CD pour la grappe ; les changements manuels sont annulés.
- **Des certificats, pas des mots de passe.** Chaque personne et chaque appareil a un certificat client ; les applications lisent l'identité vérifiée. Seuls les outils d'administration qui peuvent modifier le laboratoire (Argo CD, Argo Workflows, Alertmanager) demandent aussi un mot de passe, gardé dans un gestionnaire de mots de passe.
- **Corriger la cause, pas le symptôme.** Les réparations automatiques sont comptées, et une réparation qui se répète est signalée plutôt que relancée.
- **Des chiffres honnêtes.** Le décompte des vulnérabilités ne compte que ce qui peut être corrigé, avec des exceptions écrites.
