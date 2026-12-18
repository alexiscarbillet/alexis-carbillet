---
title: AI Newsletter
description: A multi-topic, AI-powered newsletter generation engine covering cloud, CNCF, SQL, Linux, Bash, Python, electronics, hardware, Canadian news and homelab CVE alerts.
---

# AI Newsletter

Multi-topic AI-powered newsletter generation engine.

The AI Newsletter is a platform that automatically generates multiple specialized newsletters across diverse domains: Cloud Infrastructure (AWS/GCP/Azure), CNCF projects, AI and neural networks, networking, SQL tips, Linux administration, Bash scripting, Python programming, Electrical Engineering, Computer Hardware, daily Canada news, monthly Canada and Quebec law changes, and daily CVE alerts for a homelab stack. Each newsletter is independently generated using AI and emailed by GitHub Actions without manual intervention. Reports stay inside each workflow run (email and run summary); only the topic history is committed back to the repository.

## Key features

- Automated cloud platform analysis (AWS, GCP, Azure) with provider rotation
- CNCF project tracking with 6-month deduplication logic
- Weekly SQL tips: queries, optimization, and database best practices
- Linux administration tips: commands, system tuning, and troubleshooting
- Bash scripting techniques: automation, one-liners, and shell tricks
- Python tips: code patterns, libraries, and productivity techniques
- Electrical engineering and electronics components education
- Computer hardware trends and specifications analysis
- Daily Canada news briefing and monthly Canada and Quebec law newsletter in plain language
- Daily CVE alerts for the homelab stack, sent only when new vulnerabilities appear
- AI and networking fundamentals explained simply
- Scheduler that starts each newsletter at its time during the day (Toronto time)
- AI-powered content generation with natural language processing
- Automated history tracking to avoid duplicate topics

This project demonstrates applications of AI across multiple domains, combining real-time API integration, news and vulnerability feeds, and intelligent content creation to deliver specialized insights for professionals and enthusiasts in cloud infrastructure, Linux, SQL, scripting, electronics, hardware, security, and Canadian current affairs.

!!! success "Open source"

    The source code is public on GitHub.

    [:fontawesome-brands-github: View on GitHub](https://github.com/alexiscarbillet/info_invest){ .md-button }
