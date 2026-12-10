---
title: Invest Tools
description: Automated daily stock market briefing & Forex conversion matrix powered by Yahoo Finance and Google Gemini AI.
---

# Invest Tools

Automated daily stock market briefing & Forex conversion matrix powered by Yahoo Finance and Google Gemini AI.

[:fontawesome-brands-github: Open source](https://github.com/alexiscarbillet/invest-tools){ .md-button }

`Python 3.11` `Google Gemini AI` `Yahoo Finance API` `GitHub Actions` `Jinja2 HTML` `Forex Matrix`

## Project overview

**Invest Tools** is a serverless personal financial intelligence platform designed for daily investment decision-making. Every evening after market close (at **7:00 PM EST**), scheduled **GitHub Actions** trigger an automated Python pipeline that queries free market data via Yahoo Finance, computes multi-period return matrices across a custom 30+ stock watchlist, generates AI recommendations via **Google Gemini**, and delivers responsive HTML briefings directly to email.

## Key features & modules

<div class="grid cards" markdown>

-   :fontawesome-solid-table:{ .lg .middle } __Multi-timeframe equity matrix__

    ---

    Tracks 30+ target assets across US and Canadian exchanges (TSX, TSX-V) across 5 timeframes (**1-Day**, **1-Week**, **1-Month**, **3-Months**, **YTD**), benchmarking alpha against the S&P 500, TSX Composite, and Nasdaq 100.

-   :fontawesome-solid-bolt:{ .lg .middle } __Google Gemini AI advisor__

    ---

    Analyzes matrix tables to identify standout momentum leaders, potential oversold bounces, and risk factors, formulating an actionable next-day trading checklist with built-in multi-model fallbacks and exponential retries.

-   :fontawesome-solid-money-bill-transfer:{ .lg .middle } __Cross-currency Forex matrix__

    ---

    Computes complete real-time cross-rate conversion matrices between **EUR**, **CAD**, and **USD** with 52-week trading ranges, standard quick conversions, and central bank macro analysis.

-   :fontawesome-solid-clock:{ .lg .middle } __Zero-cost scheduled automation__

    ---

    Completely serverless architecture leveraging GitHub Actions cron jobs, public Yahoo Finance data, and the Google AI Studio free tier to run daily with zero hosting or API fees.

</div>

## System architecture

```text
[GitHub Actions Cron (7:00 PM EST)]
  ├── 1. Load Watchlist (config/watchlist.json)
  ├── 2. Query Yahoo Finance (yfinance API: 1D, 1W, 1M, 3M, YTD)
  ├── 3. Calculate Alpha vs S&P 500, TSX Composite, Nasdaq 100
  ├── 4. Google Gemini AI Analysis (Resilient Fallback Chain)
  ├── 5. Render Responsive HTML Template (Jinja2)
  └── 6. Dispatch Encrypted SMTP Digest to Inbox
```

!!! success "Open source"

    The code is public on GitHub. API keys and email settings stay in GitHub Actions secrets, never in the repository.

    [:fontawesome-brands-github: View on GitHub](https://github.com/alexiscarbillet/invest-tools){ .md-button }
