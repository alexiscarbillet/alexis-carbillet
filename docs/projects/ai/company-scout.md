---
title: Company Scout
description: A weekly AI scout that reads my resume, searches job boards and Canadian funding news, and ranks the top 5 part-time consulting opportunities with Google Gemini.
---

# Company Scout

A weekly AI scout that finds part-time consulting opportunities with Canadian startups and ranks the top 5 against my resume.

`Python 3.13` `Google Gemini AI` `GitHub Actions` `GitHub Issues` `Public APIs & RSS`

## Project overview

**Company Scout** looks for a side engagement of about **10 hours a week** for my consulting company, aimed at **Canadian startups**. Every Saturday morning, a scheduled **GitHub Actions** workflow reads my resume straight from this website, collects published gigs and Canadian startup funding news, filters them with simple rules, and asks **Google Gemini** to score what remains. The **top 5** become GitHub issues, each with the reason it fits and a ready-to-use pitch. Closing an issue with a label (applied, interviewing, not interested) makes sure it never comes back.

## Key features

<div class="grid cards" markdown>

-   :fontawesome-solid-id-card:{ .lg .middle } __Resume as the source of truth__

    ---

    The matching reads my [resume](../../resume.md) and [consulting](../../consulting.md) pages at every run, so updating this website updates the recommendations. A small preferences file adds what a resume does not say: hours, Canadian clients, roles and exclusions.

-   :fontawesome-solid-magnifying-glass-dollar:{ .lg .middle } __Posted gigs and funding leads__

    ---

    Two kinds of opportunities: **posted** gigs from job boards (contract, part-time, fractional), and **leads**: Canadian startups that just raised a seed to Series B round and will soon need cloud, SRE, security or AI help. For leads, Gemini drafts a short message to the CTO or founder.

-   :fontawesome-solid-ranking-star:{ .lg .middle } __Two-stage ranking__

    ---

    Free rule filters first (already seen, too old, not contract or part-time, not open to Canada, not a tech role, possible conflict of interest), then a single **Gemini** call scores every remaining candidate as JSON: skill fit, startup stage, part-time fit, Canadian client and conflict risk. The weekly mix always keeps at least one gig and one lead.

-   :fontawesome-solid-list-check:{ .lg .middle } __GitHub issues as memory__

    ---

    Each pick is an issue with a hidden marker, so nothing is recommended twice, not even the same company from another source. Issues marked *not interested* are fed back to Gemini, which then scores similar opportunities lower.

-   :fontawesome-solid-scale-balanced:{ .lg .middle } __Conflict-of-interest guard__

    ---

    Anything that could conflict with my day job is excluded twice: by whole-word keyword rules in English and French, and by Gemini's own conflict rating. The tool flags conflicts; clearing them stays a human decision.

-   :fontawesome-solid-clock:{ .lg .middle } __Zero-cost automation__

    ---

    GitHub Actions, official APIs and RSS feeds (Hacker News, Himalayas, Remotive, We Work Remotely, BetaKit) and the Gemini free tier. No scraping, no hosting, no fees. A failing source is skipped and reported, never blocking the run.

</div>

## System architecture

```text
[GitHub Actions Cron (Saturday morning, Montreal)]
  ├── 1. Read my resume and consulting pages from this website
  ├── 2. Read past picks from GitHub issues (open and closed)
  ├── 3. Fetch posted gigs (job board APIs and feeds) and leads (Canadian funding news)
  ├── 4. Rule filters: seen, age, contract or part-time, Canada, tech role, conflict of interest
  ├── 5. Google Gemini scoring (one JSON call, resilient model fallback)
  ├── 6. Weekly mix: top 5 with at least one gig and one lead
  └── 7. Open one GitHub issue per pick, with the pitch or LinkedIn message
```

!!! info "Roadmap"

    A weekly email digest of the picks is planned for early 2027, along with more Canadian sources such as VC portfolio job boards and Quebec tech news.

!!! note "Private repository"

    The code lives in a private repository because it holds my personal preferences and application history.
