# alexis-carbillet.com

Personal website of Alexis Carbillet, built with [Zensical](https://zensical.org).

## Structure

- `zensical.toml`: site configuration and navigation (English)
- `zensical.fr.toml`: the same for the French site, served under `/fr/`; keep its navigation in step
- `docs/`: English pages in Markdown, plus images, `CNAME` and `robots.txt`
- `docs-fr/`: the same pages in French, at the same paths (the build refuses a page missing in either language)
- `build_site.py`: builds both sites; it copies `docs/assets/` into `docs-fr/assets/` first
- `overrides/main.html`: link previews, language links (`hreflang`) and redirects from the old `/#/...` URLs
- `docs/assets/javascripts/contact.js`: the contact form, which opens the visitor's email app

## Run locally

```bash
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt   # Windows
# .venv/bin/pip install -r requirements.txt     # macOS / Linux
.venv/Scripts/zensical serve                     # English only, live reload
.venv/Scripts/python build_site.py               # both languages into site/
```

Then open http://localhost:8000.

## Deploy

Every push to `main` builds the site and publishes it to the `gh-pages` branch through `.github/workflows/deploy.yml`.
