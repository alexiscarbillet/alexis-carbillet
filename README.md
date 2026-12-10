# alexis-carbillet.com

Personal website of Alexis Carbillet, built with [Zensical](https://zensical.org).

## Structure

- `zensical.toml`: site configuration and navigation
- `docs/`: pages in Markdown, plus images, `CNAME`, `ads.txt` and `robots.txt`
- `overrides/main.html`: AdSense script and redirects from the old `/#/...` URLs

## Run locally

```bash
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt   # Windows
# .venv/bin/pip install -r requirements.txt     # macOS / Linux
.venv/Scripts/zensical serve
```

Then open http://localhost:8000.

## Deploy

Every push to `main` builds the site and publishes it to the `gh-pages` branch through `.github/workflows/deploy.yml`.
