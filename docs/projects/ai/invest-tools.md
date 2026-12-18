---
title: Invest Tools
description: Weekday Nasdaq-100 and TSX newsletters with Gemini AI recommendations, plus Forex, earnings and dividend reports, powered by Yahoo Finance.
---

# Invest Tools

Weekday Nasdaq-100 and TSX newsletters with Gemini AI recommendations, plus Forex, earnings and dividend reports, powered by Yahoo Finance.

[:fontawesome-brands-github: Open source](https://github.com/alexiscarbillet/invest-tools){ .md-button }

`Python 3.11` `Google Gemini AI` `Yahoo Finance API` `GitHub Actions` `Jinja2 HTML` `Nasdaq-100` `S&P/TSX`

## Project overview

**Invest Tools** is a serverless personal financial intelligence platform designed for daily investment decision-making. Every weekday after the close, scheduled **GitHub Actions** send two separate newsletters, one for the **Nasdaq-100** and one for the **S&P/TSX Composite**: the top 50 stocks of the year and the bottom 20 of the day, read by **Google Gemini** for next-session recommendations. Index members come from Wikipedia and prices from Yahoo Finance; both emails share one responsive HTML template. Forex, quarterly earnings and monthly dividend reports for a custom watchlist complete the suite.

## Key features & modules

<div class="grid cards" markdown>

-   :fontawesome-solid-table:{ .lg .middle } __Nasdaq-100 & TSX stocks to watch__

    ---

    Ranks every member of the **Nasdaq-100** (about 100 stocks) and the **S&P/TSX Composite** (about 220) each weekday: the **top 50 of the year** and the **bottom 20 of the day**, with 1-week, 1-month and year-to-date returns, the index's own move and market breadth.

-   :fontawesome-solid-bolt:{ .lg .middle } __Google Gemini AI advisor__

    ---

    Analyzes each index's leaders and laggards to identify standout momentum, potential oversold bounces in strong names, and risk factors, formulating an actionable next-day trading checklist with built-in multi-model fallbacks and exponential retries.

-   :fontawesome-solid-money-bill-transfer:{ .lg .middle } __Cross-currency Forex matrix__

    ---

    Computes cross-rate conversion matrices between **EUR**, **CAD**, and **USD** with 52-week trading ranges and central bank macro analysis, alongside a 5-quarter earnings briefing (SQLite history) and a monthly dividend yield report for the watchlist.

-   :fontawesome-solid-clock:{ .lg .middle } __Zero-cost scheduled automation__

    ---

    Completely serverless architecture leveraging GitHub Actions cron jobs, public Yahoo Finance data, and the Google AI Studio free tier to run daily with zero hosting or API fees.

</div>

## System architecture

```text
[GitHub Actions Cron (weekdays after the close): Nasdaq-100, then S&P/TSX Composite]
  ├── 1. Read the index members from Wikipedia
  ├── 2. Query Yahoo Finance (yfinance API: 1D, 1W, 1M, YTD)
  ├── 3. Rank the top 50 of the year and the bottom 20 of the day
  ├── 4. Google Gemini AI Analysis (Resilient Fallback Chain)
  ├── 5. Render the shared responsive HTML template (Jinja2)
  └── 6. Dispatch Encrypted SMTP Digest to Inbox (list also in the run summary)
```

!!! success "Open source"

    The code is public on GitHub. API keys and email settings stay in GitHub Actions secrets, never in the repository.

    [:fontawesome-brands-github: View on GitHub](https://github.com/alexiscarbillet/invest-tools){ .md-button }
