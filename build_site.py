#!/usr/bin/env python3
"""Builds the English site into site/ and the French site into site/fr/.

    python build_site.py

The French pages live in docs-fr/ and share the images, styles and scripts of docs/assets/:
they are copied into docs-fr/assets/ (ignored by Git) before the French build.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def build(config: str) -> None:
    subprocess.run([sys.executable, "-m", "zensical", "build", "--clean", "-f", config], cwd=ROOT, check=True)


def main() -> None:
    # Every page must exist in both languages, so the language switch always lands on a page.
    english = {p.relative_to(ROOT / "docs") for p in (ROOT / "docs").rglob("*.md")}
    french = {p.relative_to(ROOT / "docs-fr") for p in (ROOT / "docs-fr").rglob("*.md")}
    if english != french:
        for path in sorted(english - french):
            print(f"missing in French: docs-fr/{path.as_posix()}")
        for path in sorted(french - english):
            print(f"missing in English: docs/{path.as_posix()}")
        sys.exit(1)
    build("zensical.toml")
    assets = ROOT / "docs-fr" / "assets"
    shutil.rmtree(assets, ignore_errors=True)
    shutil.copytree(ROOT / "docs" / "assets", assets)
    build("zensical.fr.toml")
    print("Built site/ (English) and site/fr/ (French)")


if __name__ == "__main__":
    main()
