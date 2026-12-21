---
title: Resume
description: Explore Alexis Carbillet's professional resume. Principal SRE & AI Engineer experience, Master in AI & Data Science, verified cloud certifications, projects and teaching.
---

# Resume

Principal Site Reliability Engineer with more than ten years in cloud infrastructure, reliability and AI. Designs and runs multi-cloud platforms on GCP and Azure: infrastructure as code with OpenTofu, Kubernetes, observability, identity and security. Before that, ran OVHcloud's public cloud across more than 40 regions, and built AI products from edge facial recognition to speech recognition.

[:fontawesome-brands-linkedin: LinkedIn](https://www.linkedin.com/in/alexis-carbillet/){ .md-button .md-button--primary }
[:fontawesome-brands-github: GitHub](https://github.com/alexiscarbillet){ .md-button }
[:fontawesome-solid-envelope: Contact](contact.md){ .md-button }
[Consulting :octicons-arrow-right-24:](consulting.md){ .md-button }

## :fontawesome-solid-briefcase: Professional Experience

### ARTM (Agence métropolitaine de transport de Montréal)

*July 2025 – Present · 1 year 5 months in total*

#### Principal SRE, Orchestration Platform

:octicons-calendar-24: October 2026 – Present

- **Infrastructure as Code on GCP and Azure.** Designed and operated the multi-environment (non-prod, prod, sandbox) infrastructure of a public-transit mobility platform with OpenTofu/Terraform: GKE clusters, IAM, Artifact Registry, certificate management, Cloud Armor and workload identity federation.
- **Reusable module library.** Maintained an Nx monorepo of independent, versioned OpenTofu modules for GCP, Azure and platform resources, tested with native tofu test and runnable examples, and published as OCI artifacts to GitHub Container Registry.
- **CI/CD and release automation.** Built pipelines that detect changed modules, bump versions from Conventional Commits, run tests, publish OCI images, and generate changelogs and GitHub releases. Infrastructure changes go through GitOps-style plan/apply workflows (Digger).
- **Secure bootstrap and state management.** Automated the foundation for Terraform delivery: HSM-backed KMS keys that encrypt state, per-environment GCS state buckets, and least-privilege service accounts. Prod changes require PIM-based elevation and service-account impersonation.
- **Platform and observability services.** Provisioned shared services for product teams: self-hosted GitHub runners with Workload Identity, Argo CD and KEDA on Kubernetes, a private certificate authority (step-ca), and observability (OpenTelemetry collector, Grafana, Alertmanager, alert routing). Onboarded product workloads across a dozen-plus domains.

#### Principal SRE, Cybersecurity

:octicons-calendar-24: July 2025 – October 2026

- **Cross-cloud IAM.** Engineered a cross-environment IAM platform across Azure and GCP using Terraform and GitHub Actions, with Microsoft Entra ID, Workforce Identity Federation and Google Cloud IAM enforcing least privilege.
- **Unified threat monitoring.** Designed and deployed a unified monitoring solution spanning GitHub, Microsoft Sentinel, Entra ID and Google Cloud Security Command Center (SCC) to accelerate threat detection.
- **Security platform.** Engineered a cross-cloud security platform across Azure and GCP integrating Sentinel, Defender and Security Center.
- **Agentic AppSec orchestrator.** Built an agentic application security (AppSec) orchestrator to streamline vulnerability triage and resolution.
- **Automation tooling.** Developed automation tools with Python, HTMX and Bash to eliminate recurring infrastructure bottlenecks.

### OVHcloud

*July 2021 – July 2025 · 4 years in total*

#### Site Reliability Engineer, Public Cloud

:octicons-calendar-24: July 2021 – July 2025

- **Global public cloud.** Managed public cloud infrastructure across **more than 40 regions and 50 local zones** using OpenStack, Kubernetes and Terraform.
- **Incident command.** Led multiple high-severity production incident calls, aligning cross-functional teams to isolate root causes and restore service.
- **Observability platform.** Designed and built an observability platform with Prometheus, Thanos, Pyrra, Sentry, Percona Monitoring, OpenSearch and Grafana.
- **Self-healing CI/CD.** Developed CI/CD pipelines and proactive self-healing triggers to mitigate common faults and streamline global deployments.
- **Internal tooling.** Built internal APIs, system tools and backend databases with Python, Go, HTMX and Bash.
- **Predictive AI.** Implemented predictive AI models for capacity planning and equipment failure forecasting, and trained an LLM for internal documentation.

### Ice Gateway GmbH

*October 2015 – July 2021 · 5 years 9 months in total*

#### ML Engineer

:octicons-calendar-24: October 2017 – July 2021

- Engineered **ICEsecure**, a low-latency, edge-based multi-camera facial recognition system built with TensorFlow and deployed on GCP for access management.
- Architected **ICEassist**, an AI-powered voice recognition system for public transit accessibility, deployed on iOS and Android.
- Led customer integrations and demos, and reported progress to executive stakeholders.

#### Sysadmin

:octicons-calendar-24: October 2015 – October 2017

- Administered local server infrastructure, maintaining high availability and network security.
- Built real-time dashboards for IoT sensor streams and operational telemetry.
- Redesigned the company websites and improved their SEO to grow traffic.

## :fontawesome-solid-screwdriver-wrench: Skills

| Area | Tools |
| ---- | ----- |
| Cloud | GCP, Azure, AWS, OVHcloud |
| Infrastructure as code | OpenTofu, Terraform, Helm, Ansible, Puppet |
| Orchestration | Kubernetes, Argo CD, KEDA, OpenStack |
| CI/CD | GitHub Actions, Digger, Argo Workflows |
| Observability | OpenTelemetry, Prometheus, Thanos, VictoriaMetrics, Grafana, OpenSearch, Sentry |
| Security | IAM, Entra ID, workload identity federation, Microsoft Sentinel and Defender, Google Security Command Center, step-ca, mTLS, AppSec triage |
| Software | Python, Go, Bash, JavaScript, React, HTMX |
| AI | LLMs, agents, speech and image recognition, predictive models |

## :fontawesome-solid-code: Projects

<div class="grid cards" markdown>

-   :fontawesome-solid-server:{ .lg .middle } __Kubernetes homelab__

    ---

    K3s run entirely with Ansible and Argo CD: 19 custom household apps, certificate (mTLS) sign-in, VictoriaMetrics observability, self-healing workflows and off-site backups.

    [:octicons-arrow-right-24: Homelab](projects/homelab/index.md)

-   :fontawesome-solid-robot:{ .lg .middle } __AI tools__

    ---

    AI-generated newsletters, investment reports and a weekly consulting-lead scout, built with Gemini.

    [:octicons-arrow-right-24: AI projects](projects/ai/index.md)

</div>

## :fontawesome-solid-chalkboard-user: Teaching

<div class="grid cards" markdown>

-   :fontawesome-solid-terminal:{ .lg .middle } __Killercoda scenarios__

    ---

    Hands-on labs to prepare the CKA certification and learn Linux administration.

    [:octicons-arrow-right-24: Killercoda](teaching/killercoda/index.md)

-   :fontawesome-solid-podcast:{ .lg .middle } __Podcasts__

    ---

    AI for everyone and Hyperscaler Showdown, on Spotify.

    [:octicons-arrow-right-24: Podcasts](teaching/podcasts/index.md)

</div>

## :fontawesome-solid-graduation-cap: Education & Degrees

| Degree | Institution | Year |
| ------ | ----------- | ---- |
| Master in AI & Data Science | [IMT Mines Alès](https://www.imt-mines-ales.fr/en) | 2020 |

## :fontawesome-solid-language: Languages

| Language | Level |
| -------- | ----- |
| French | Native |
| English | Proficient |
| Spanish | Intermediate |
| Russian | Elementary |
| Italian | Beginner |

## :fontawesome-solid-certificate: Certifications & Credentials

| Certification | Issuer | Year |
| ------------- | ------ | ---- |
| [Certified Kubernetes Administrator (CKA)](https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/) | Cloud Native Computing Foundation | 2024 |
| [Google Cybersecurity Professional](https://www.coursera.org/account/accomplishments/professional-cert/4G8V8SJ8KL43) | Google | 2024 |
| [Generative AI Leader](https://cloud.google.com/learn/certification/generative-ai-leader) | Google Cloud | 2026 |
| [Cryptography](https://www.coursera.org/account/accomplishments/verify/8WBQFLPL2ZAX) | Stanford University | 2020 |
| Cloud foundations: [Azure Fundamentals](https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/?practice-assessment-type=certification), [AWS Cloud Practitioner](https://cp.certmetrics.com/amazon/en/public/verify/credential/5ffbeedbd537410a9cd0f1e4ed1956bc), [Cloud Digital Leader](https://cloud.google.com/learn/certification/cloud-digital-leader) | Microsoft, AWS, Google Cloud | 2024–2025 |
| Development: [Meta Android Developer](https://www.coursera.org/account/accomplishments/professional-cert/2QRFZWI6SKK8), [Meta Front-End Developer](https://www.coursera.org/account/accomplishments/professional-cert/AKWNTQX58XTD) | Meta | 2025 |

!!! tip "Interested in working together?"

    Check out my [consulting services](consulting.md) or write to me at [contact@alexis-carbillet.com](mailto:contact@alexis-carbillet.com).
