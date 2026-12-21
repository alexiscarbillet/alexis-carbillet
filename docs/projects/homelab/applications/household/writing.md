---
title: "Writing"
description: "A private book of our writing, rendered by mdBook."
---

# Writing

![Writing icon](../../../../assets/app-icons/writing.svg){ .platform-logo }

A private book of our writing, rendered by mdBook.

**Stack:** `Node.js 24` `mdBook` `OpenTelemetry`

## Key features

- **Write in VS Code:** chapters are Markdown files in a private repository; a push updates the book within 15 minutes.
- **One book, chapters as files:** mdBook gives the table of contents, search and a clean reading view.
- **Same rules as the other apps:** certificate sign-in, network policy, pinned image, non-root.

## How it works

<figure class="diagram-figure" markdown="0">
<svg class="diagram" viewBox="0 0 1090 180" role="img" aria-labelledby="d-t d-d" xmlns="http://www.w3.org/2000/svg">
<title id="d-t">How the Writing app builds the book</title><desc id="d-d">Chapters written in VS Code are pushed to a private repository. In the writing pod, a sync loop fetches it, mdBook builds the book and switches it in atomically, and Traefik serves it behind the client certificate.</desc>
<defs><marker id="d-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-headfill" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="d-frame" x="450" y="16" width="400" height="148" rx="14"/>
<text class="d-frame-label" x="466" y="38">writing pod</text>
<rect class="d-box" x="10" y="60" width="170" height="60" rx="10"/>
<text class="d-title" x="95" y="86">VS Code</text>
<text class="d-sub" x="95" y="105">chapters in Markdown</text>
<rect class="d-box" x="240" y="60" width="180" height="60" rx="10"/>
<text class="d-title" x="330" y="86">Private repository</text>
<text class="d-sub" x="330" y="105">the book&#x27;s content</text>
<rect class="d-box" x="470" y="60" width="160" height="60" rx="10"/>
<text class="d-title" x="550" y="86">Sync loop</text>
<text class="d-sub" x="550" y="105">every 15 minutes</text>
<rect class="d-box" x="670" y="60" width="160" height="60" rx="10"/>
<text class="d-title" x="750" y="86">mdBook build</text>
<text class="d-sub" x="750" y="105">switched in atomically</text>
<rect class="d-box" x="910" y="60" width="170" height="60" rx="10"/>
<text class="d-title" x="995" y="86">Traefik</text>
<text class="d-sub" x="995" y="105">client certificate</text>
<line class="d-arrow" x1="180" y1="90" x2="240" y2="90" marker-end="url(#d-head)"/>
<text class="d-label" x="210" y="80">git push</text>
<line class="d-arrow" x1="420" y1="90" x2="470" y2="90" marker-end="url(#d-head)"/>
<text class="d-label" x="445" y="80">fetch</text>
<line class="d-arrow" x1="630" y1="90" x2="670" y2="90" marker-end="url(#d-head)"/>
<line class="d-arrow" x1="830" y1="90" x2="910" y2="90" marker-end="url(#d-head)"/>
<text class="d-label" x="870" y="80">serve</text>
</svg>
</figure>

- The app repository (the sync loop, mdBook and the server) is public; the writing stays in a private repository, read with a read-only deploy key.
- Each build is switched in atomically, so readers never see a half-built book. A failed sync keeps the last good book and raises an alert.

## Deployed resources

Namespace `apps`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| writing / homelab-app | Deployment | `ghcr.io/alexiscarbillet/homelab-writing:sha-39705c4` | cpu 25m, memory 64Mi | cpu 500m, memory 256Mi |

No volume: the book is rebuilt from the content repository when the pod starts.

## Backups & self-healing

- Nothing to back up in the cluster: the content repository is the source of truth.
- Self-healing: crash loops and stuck rollouts restart the workload.

## Sources

- Repository: [homelab-writing](https://github.com/alexiscarbillet/homelab-writing)
- Content: a private repository
- Deployed by: `homelab-gitops` (private)
