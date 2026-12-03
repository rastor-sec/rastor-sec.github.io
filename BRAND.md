# Brand placeholders

The site currently uses **Rastro** as a placeholder because the final name is
still undecided. Everything brand-related is confined to the files below; no
build step is required.

## Name and tagline

| Where | What to change |
|---|---|
| `index.html` | `<title>`, meta description, Open Graph/Twitter tags, JSON-LD `name` |
| `index.html` | header `.brand span`, footer `.footer-brand span` |
| `index.html` | hero `h1`, `.lede`, final CTA copy |
| `styles.css` | none (no name in CSS) |
| `assets/logo*` | replace the logo files |
| `README.md` | project description |
| `robots.txt`, `sitemap.xml` | domain |

Recommended replacements:

```bash
# Name
rg -l "Rastro" .          # then edit
# Domain
rg -l "rastro-sec.dev" .  # then edit
rg -l "github.com/rastro-sec/engine" .
```

## Logo files

| File | Use |
|---|---|
| `assets/logo.png` | favicon and header mark (512x512, dark) |
| `assets/logo-light.png` | mark on light backgrounds |
| `assets/logo-monochrome.png` | single-color mark |
| `assets/logo.svg` / `logo-dark.svg` | vector mark for light/dark backgrounds |
| `assets/logo-wordmark.png` / `-dark.png` | horizontal lockup with tagline |
| `assets/social-preview.png` | Open Graph / Twitter image (1280x640) |

## Colors

Defined once at the top of `styles.css`:

```css
--bg: #070b14;
--surface: #0b1220;
--line: #1c2a40;
--text: #e6edf7;
--muted: #93a4bc;
--cyan: #22d3ee;
```

Changing those five variables re-themes the whole page.

## Honesty checklist

Before publishing, confirm that every claim on the page is still true:

- symbol-level reachability (Go through govulncheck, JS/TS through the curated
  dataset);
- OSV matching, real CVSS v3.1, EPSS and CISA KEV;
- SARIF 2.1.0 and CycloneDX 1.5 with a dependency graph;
- `.rastro.yml` policies, baseline mode and exit code 1;
- secrets never stored, only package coordinates leave the machine;
- MIT license, single binary, no telemetry.
