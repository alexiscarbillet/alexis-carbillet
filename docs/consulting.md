---
title: Consulting
description: Fractional SRE, cloud platform, security and AI engineering for Canadian startups and small companies. Hands-on senior help, about 10 hours a week, remote or in Montreal, in English or French.
---

# Consulting

**Senior SRE, cloud, security and AI engineering for Canadian startups, a few hours a week.**

You raised your seed or Series A and the product works. Now the infrastructure has to hold: more customers, a first security questionnaire, an on-call rotation nobody wants, an AI feature to ship. A full-time principal engineer is not in the budget yet. I fill that gap with about **10 hours a week of hands-on senior work**, contracted through my Quebec corporation.

[:fontawesome-solid-envelope: Write to me](contact.md){ .md-button .md-button--primary }
[:fontawesome-brands-linkedin: LinkedIn](https://www.linkedin.com/in/alexis-carbillet/){ .md-button }
[Read my resume :octicons-arrow-right-24:](resume.md){ .md-button }

<div class="grid cards" markdown>

-   :fontawesome-solid-user-gear: __Principal SRE today__

    Multi-cloud platform and security on GCP and Azure, in Montreal

-   :fontawesome-solid-server: __40+ cloud regions__

    Public cloud run at OVHcloud, plus 50 local zones

-   :fontawesome-solid-robot: __AI since 2017__

    From edge vision and speech products to LLM agents

-   :fontawesome-solid-certificate: __CKA, 9 certifications__

    And a Master's in AI & Data Science (IMT Mines Alès)

</div>

## Is it a good fit?

<div class="grid" markdown>

!!! success "A good fit"

    - A Canadian startup, seed to Series B, or a small company
    - No dedicated SRE, platform or security engineer yet, or one who needs a senior second opinion
    - You want someone who writes the code and opens the pull requests, not only a slide deck
    - A defined problem, or a steady few hours a week

!!! failure "Not a fit"

    - A full-time role or an employment contract: I work B2B only
    - More than about 10 hours a week, or 24/7 on-call duty

</div>

## What I can help with

<div class="grid cards" markdown>

-   :fontawesome-solid-cloud:{ .lg .middle } __A cloud platform you can trust__

    ---

    *"Our infrastructure was clicked together in a console, and only one person knows how."*

    I move it to code that anyone on the team can read, review and rebuild: Terraform or OpenTofu modules, Kubernetes, CI/CD and GitOps, with separate environments and least-privilege access from day one.

    - Landing zones on GCP, Azure or AWS
    - Kubernetes (GKE, AKS, EKS, K3s) with Argo CD and Helm
    - GitHub Actions pipelines: tests, releases, plan and apply
    - A cost review: what you pay for and do not use

    `Terraform` `OpenTofu` `Kubernetes` `GCP` `Azure` `AWS` `OVHcloud` `OpenStack` `GitHub Actions` `Argo CD`

-   :fontawesome-solid-chart-line:{ .lg .middle } __Reliability and observability__

    ---

    *"We learn about outages from our customers."*

    I set up the metrics, logs and traces that show what is wrong before users do, alerts that are worth waking up for, and a calm way to handle incidents and learn from them.

    - OpenTelemetry, Prometheus or VictoriaMetrics, Grafana, Sentry
    - SLOs and alerts tied to what users feel
    - Incident process, runbooks and blameless postmortems
    - Backups that are restored and tested, and self-healing for known failures

    `SRE` `Observability` `OpenTelemetry` `Prometheus` `Thanos` `Grafana` `SLO / SLI` `Incident response`

-   :fontawesome-solid-shield-halved:{ .lg .middle } __Security and access__

    ---

    *"A big customer just sent us a security questionnaire."*

    I put in place the basics that customers and auditors ask about, and the evidence to show them: who can access what, how secrets are kept, and how threats and vulnerabilities are found and fixed.

    - Single sign-on and least-privilege IAM (Entra ID, Google Cloud IAM, identity federation)
    - Secrets management, and vulnerability scanning in CI
    - Security logging and threat detection (Microsoft Sentinel, Defender, Google SCC)
    - Agentic vulnerability triage that turns findings into fixes

    `Cloud security` `IAM` `Entra ID` `Zero trust` `Sentinel` `AppSec` `DevSecOps`

-   :fontawesome-solid-robot:{ .lg .middle } __AI that runs in production__

    ---

    *"We want AI in the product, but the demo is not a product."*

    I build LLM workflows and agents with the engineering around them: evaluation, cost limits, logging, and infrastructure that scales; or predictive models where an LLM is the wrong tool.

    - Agents and LLM workflows (Gemini, Claude, GPT) with evaluation and guardrails
    - Document assistants and internal tools on your own data
    - Forecasting and anomaly detection (capacity, failures, finance)
    - Speech and image recognition, also on edge devices

    `AI engineering` `LLMs` `Agents` `Machine learning` `Python` `Go` `Edge AI`

</div>

## Ways to work together

<div class="grid cards" markdown>

-   :fontawesome-solid-magnifying-glass:{ .lg .middle } __Review__

    ---

    A fixed scope, agreed upfront. With read-only access, I review your architecture, reliability, security or AI setup and hand over a written report: what to fix first, why, and a plan for the next 90 days.

-   :fontawesome-solid-hammer:{ .lg .middle } __Project__

    ---

    One defined result: infrastructure moved to Terraform, an observability stack, SSO and least-privilege access, an AI agent in production. It ends with documentation and a handover to your team.

-   :fontawesome-solid-user-clock:{ .lg .middle } __Fractional SRE__

    ---

    A few hours every week, month to month: pull request reviews, platform work, on-call and incident coaching, and a senior voice in architecture decisions while you grow the team.

</div>

## Selected work

From my roles so far, all on my [resume](resume.md):

- **Infrastructure as reusable modules.** A monorepo of independent, versioned OpenTofu modules for GCP and Azure, tested with `tofu test`, released automatically from Conventional Commits and published as OCI artifacts. Product teams in a dozen-plus domains build on it.
- **Cross-cloud identity.** One IAM platform across Azure and GCP with Entra ID and Workforce Identity Federation: least privilege by default, production changes only through just-in-time elevation.
- **Observability at scale.** A Prometheus, Thanos, Grafana, OpenSearch and Sentry platform for a public cloud in more than 40 regions, with self-healing triggers for common faults, and command of high-severity incident calls.
- **Agentic security.** An AppSec orchestrator that triages vulnerabilities and drives them to resolution.
- **AI products.** An edge facial recognition system for access control, and a voice assistant for public transit accessibility on iOS and Android.
- **In the open.** [My homelab](projects/homelab/index.md) runs everything I recommend at small scale: Kubernetes managed with Ansible and GitOps, certificate sign-in, metrics, logs and traces, self-healing workflows, and tested off-site backups. It is documented on this site.

## How an engagement goes

1. **A first conversation.** By [email](contact.md) or on LinkedIn, then a short video call: where you are, what hurts, what success looks like.
2. **A written proposal.** Scope, deliverables, schedule and price, before any work starts.
3. **The work.** In your accounts and repositories, through pull requests your team can review, with a short written update every week.
4. **Handover.** Documentation, runbooks and a session with your team, so nothing depends on me afterwards.

## Practical details

??? question "How much time can you give?"

    About 10 hours a week, alongside my full-time role. I only commit to what fits in that time, and say so upfront when a project needs more.

??? question "Remote or on site? In which language?"

    Remote, or on site in Montreal. In English or French.

??? question "How is it contracted?"

    A B2B contract with my Quebec corporation, invoiced, never employment.

??? question "How do you handle access and confidentiality?"

    I work in your accounts, with the least access the work needs, removed at the end.

!!! tip "Let's talk"

    Tell me in a few lines where you are and what is getting in the way, at [contact@alexis-carbillet.com](mailto:contact@alexis-carbillet.com) or with the [contact form](contact.md).

    [:fontawesome-solid-envelope: Write to me](contact.md){ .md-button .md-button--primary }
    [:fontawesome-brands-linkedin: LinkedIn](https://www.linkedin.com/in/alexis-carbillet/){ .md-button }
    [:fontawesome-brands-github: See my GitHub](https://github.com/alexiscarbillet){ .md-button }
