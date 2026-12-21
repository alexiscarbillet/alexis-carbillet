---
title: "CV"
description: "Le CV d'Alexis Carbillet : expérience de SRE principal et d'ingénieur en IA, maîtrise en IA et science des données, certifications infonuagiques vérifiées, projets et formation."
---

# CV

Ingénieur principal en fiabilité des sites (SRE) avec plus de dix ans d'expérience en infrastructures infonuagiques, fiabilité et IA. Conçoit et exploite des plateformes multinuages sur GCP et Azure : infrastructure as code avec OpenTofu, Kubernetes, observabilité, identités et sécurité. Auparavant, a exploité le nuage public d'OVHcloud dans plus de 40 régions et conçu des produits d'IA, de la reconnaissance faciale embarquée à la reconnaissance vocale.

[:fontawesome-brands-linkedin: LinkedIn](https://www.linkedin.com/in/alexis-carbillet/){ .md-button .md-button--primary }
[:fontawesome-brands-github: GitHub](https://github.com/alexiscarbillet){ .md-button }
[:fontawesome-solid-envelope: Contact](contact.md){ .md-button }
[Services-conseils :octicons-arrow-right-24:](consulting.md){ .md-button }

## :fontawesome-solid-briefcase: Expérience professionnelle

### ARTM (Agence métropolitaine de transport de Montréal)

*Juillet 2025 – aujourd'hui · 1 an et 5 mois au total*

#### SRE principal, plateforme d'orchestration

:octicons-calendar-24: Octobre 2026 – aujourd'hui

- **Infrastructure as code sur GCP et Azure.** Conçu et exploité avec OpenTofu et Terraform l'infrastructure multienvironnement (hors production, production et bac à sable) d'une plateforme de mobilité en transport collectif : grappes GKE, IAM, Artifact Registry, gestion des certificats, Cloud Armor et fédération d'identités des charges de travail.
- **Bibliothèque de modules réutilisables.** Maintenu un monodépôt Nx de modules OpenTofu indépendants et versionnés pour GCP, Azure et les ressources de la plateforme, testés avec tofu test et des exemples exécutables, et publiés comme artefacts OCI dans GitHub Container Registry.
- **CI/CD et automatisation des versions.** Créé des pipelines qui détectent les modules modifiés, versionnent selon les Conventional Commits, exécutent les tests, publient les images OCI et génèrent les journaux de modifications et les versions GitHub. Les changements d'infrastructure passent par des flux plan/apply de type GitOps (Digger).
- **Initialisation et états sécurisés.** Automatisé le socle de la livraison Terraform : clés KMS protégées par HSM qui chiffrent l'état, compartiments d'état GCS par environnement et comptes de service à privilèges minimaux. Les changements en production exigent une élévation par PIM et l'emprunt d'identité d'un compte de service.
- **Services de plateforme et observabilité.** Mis en place des services partagés pour les équipes produit : exécuteurs GitHub autohébergés avec Workload Identity, Argo CD et KEDA sur Kubernetes, autorité de certification privée (step-ca) et observabilité (collecteur OpenTelemetry, Grafana, Alertmanager, routage des alertes). Intégré des charges de travail produit dans plus d'une douzaine de domaines.

#### SRE principal, cybersécurité

:octicons-calendar-24: Juillet 2025 – octobre 2026

- **IAM multinuage.** Conçu une plateforme IAM multienvironnement sur Azure et GCP avec Terraform et GitHub Actions, où Microsoft Entra ID, Workforce Identity Federation et Google Cloud IAM appliquent le moindre privilège.
- **Surveillance unifiée des menaces.** Conçu et déployé une solution de surveillance unifiée couvrant GitHub, Microsoft Sentinel, Entra ID et Google Cloud Security Command Center (SCC) pour accélérer la détection des menaces.
- **Plateforme de sécurité.** Conçu une plateforme de sécurité multinuage sur Azure et GCP intégrant Sentinel, Defender et Security Center.
- **Orchestrateur AppSec agentique.** Créé un orchestrateur agentique de sécurité applicative (AppSec) pour accélérer le triage et la résolution des vulnérabilités.
- **Outils d'automatisation.** Développé des outils d'automatisation en Python, HTMX et Bash pour éliminer des goulots d'étranglement récurrents de l'infrastructure.

### OVHcloud

*Juillet 2021 – juillet 2025 · 4 ans au total*

#### SRE, nuage public

:octicons-calendar-24: Juillet 2021 – juillet 2025

- **Nuage public mondial.** Géré l'infrastructure du nuage public dans **plus de 40 régions et 50 zones locales** avec OpenStack, Kubernetes et Terraform.
- **Gestion d'incidents.** Dirigé plusieurs cellules de crise lors d'incidents majeurs en production, en coordonnant des équipes pluridisciplinaires pour isoler les causes et rétablir le service.
- **Plateforme d'observabilité.** Conçu et bâti une plateforme d'observabilité avec Prometheus, Thanos, Pyrra, Sentry, Percona Monitoring, OpenSearch et Grafana.
- **CI/CD et autoréparation.** Créé des pipelines CI/CD et des déclencheurs proactifs d'autoréparation pour corriger les pannes courantes et simplifier les déploiements mondiaux.
- **Outils internes.** Développé des API internes, des outils système et des bases de données avec Python, Go, HTMX et Bash.
- **IA prédictive.** Mis en œuvre des modèles prédictifs pour la planification de capacité et la prévision des défaillances matérielles, et entraîné un LLM pour la documentation interne.

### Ice Gateway GmbH

*Octobre 2015 – juillet 2021 · 5 ans et 9 mois au total*

#### Ingénieur en apprentissage automatique

:octicons-calendar-24: Octobre 2017 – juillet 2021

- Conçu **ICEsecure**, un système de reconnaissance faciale multicaméra à faible latence, embarqué, développé avec TensorFlow et déployé sur GCP pour la gestion des accès.
- Conçu **ICEassist**, un système de reconnaissance vocale basé sur l'IA pour l'accessibilité du transport en commun, déployé sur iOS et Android.
- Dirigé les intégrations clients et les démonstrations, et rendu compte de l'avancement à la direction.

#### Administrateur systèmes

:octicons-calendar-24: Octobre 2015 – octobre 2017

- Administré les serveurs locaux, en assurant leur haute disponibilité et la sécurité du réseau.
- Créé des tableaux de bord en temps réel pour les flux de capteurs IoT et la télémétrie opérationnelle.
- Refait les sites Web de l'entreprise et amélioré leur SEO pour accroître le trafic.

## :fontawesome-solid-screwdriver-wrench: Compétences

| Domaine | Outils |
| ------- | ------ |
| Infonuagique | GCP, Azure, AWS, OVHcloud |
| Infrastructure as code | OpenTofu, Terraform, Helm, Ansible, Puppet |
| Orchestration | Kubernetes, Argo CD, KEDA, OpenStack |
| CI/CD | GitHub Actions, Digger, Argo Workflows |
| Observabilité | OpenTelemetry, Prometheus, Thanos, VictoriaMetrics, Grafana, OpenSearch, Sentry |
| Sécurité | IAM, Entra ID, fédération d'identités des charges de travail, Microsoft Sentinel et Defender, Google Security Command Center, step-ca, mTLS, triage AppSec |
| Développement | Python, Go, Bash, JavaScript, React, HTMX |
| IA | LLM, agents, reconnaissance vocale et d'images, modèles prédictifs |

## :fontawesome-solid-code: Projets

<div class="grid cards" markdown>

-   :fontawesome-solid-server:{ .lg .middle } __Laboratoire Kubernetes maison__

    ---

    K3s géré entièrement avec Ansible et Argo CD : 19 applications maison, connexion par certificat (mTLS), observabilité VictoriaMetrics, flux d'autoréparation et sauvegardes hors site.

    [:octicons-arrow-right-24: Laboratoire maison](projects/homelab/index.md)

-   :fontawesome-solid-robot:{ .lg .middle } __Outils d'IA__

    ---

    Infolettres générées par IA, rapports d'investissement et un éclaireur hebdomadaire d'occasions de conseil, conçus avec Gemini.

    [:octicons-arrow-right-24: Projets d'IA](projects/ai/index.md)

</div>

## :fontawesome-solid-chalkboard-user: Formation

<div class="grid cards" markdown>

-   :fontawesome-solid-terminal:{ .lg .middle } __Scénarios Killercoda__

    ---

    Des laboratoires pratiques pour préparer la certification CKA et apprendre l'administration Linux.

    [:octicons-arrow-right-24: Killercoda](teaching/killercoda/index.md)

-   :fontawesome-solid-podcast:{ .lg .middle } __Balados__

    ---

    AI for everyone et Hyperscaler Showdown, sur Spotify (en anglais).

    [:octicons-arrow-right-24: Balados](teaching/podcasts/index.md)

</div>

## :fontawesome-solid-graduation-cap: Études et diplômes

| Diplôme | Établissement | Année |
| ------- | ------------- | ----- |
| Maîtrise en intelligence artificielle et science des données | [IMT Mines Alès](https://www.imt-mines-ales.fr/) | 2020 |

## :fontawesome-solid-language: Langues

| Langue | Niveau |
| ------ | ------ |
| Français | Langue maternelle |
| Anglais | Courant |
| Espagnol | Intermédiaire |
| Russe | Élémentaire |
| Italien | Débutant |

## :fontawesome-solid-certificate: Certifications

| Certification | Émetteur | Année |
| ------------- | -------- | ----- |
| [Certified Kubernetes Administrator (CKA)](https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/) | Cloud Native Computing Foundation | 2024 |
| [Google Cybersecurity Professional](https://www.coursera.org/account/accomplishments/professional-cert/4G8V8SJ8KL43) | Google | 2024 |
| [Generative AI Leader](https://cloud.google.com/learn/certification/generative-ai-leader) | Google Cloud | 2026 |
| [Cryptography](https://www.coursera.org/account/accomplishments/verify/8WBQFLPL2ZAX) | Université Stanford | 2020 |
| Fondamentaux de l'infonuagique : [Azure Fundamentals](https://learn.microsoft.com/fr-ca/credentials/certifications/azure-fundamentals/?practice-assessment-type=certification), [AWS Cloud Practitioner](https://cp.certmetrics.com/amazon/en/public/verify/credential/5ffbeedbd537410a9cd0f1e4ed1956bc), [Cloud Digital Leader](https://cloud.google.com/learn/certification/cloud-digital-leader) | Microsoft, AWS, Google Cloud | 2024–2025 |
| Développement : [Meta Android Developer](https://www.coursera.org/account/accomplishments/professional-cert/2QRFZWI6SKK8), [Meta Front-End Developer](https://www.coursera.org/account/accomplishments/professional-cert/AKWNTQX58XTD) | Meta | 2025 |

!!! tip "Envie de travailler ensemble?"

    Consultez mes [services-conseils](consulting.md) ou écrivez-moi à [contact@alexis-carbillet.com](mailto:contact@alexis-carbillet.com).
