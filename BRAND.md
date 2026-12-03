# Brand placeholders

The page uses **rastro** and `rastro-sec.dev` as placeholders while the name and
logo are decided.

## Name and domain

| Where | What to change |
|---|---|
| `index.html` | `<title>`, meta description, OG/Twitter tags, JSON-LD `name` |
| `index.html` | header `.brand` text and `data-text` |
| `index.html` | hero `h1` and `.lede` |
| `index.html` | footer `© 2026 rastro` |
| `index.html` | canonical, OG and Twitter URLs |
| `robots.txt`, `sitemap.xml` | domain |
| `favicon.svg` | the letter |

Search and replace:

```bash
rg -l "rastro" .
rg -l "rastro-sec.dev" .
```

## Logo

The design currently uses a **text mark**: a small rounded square with the
letter `r` next to the wordmark. When the final logo exists:

1. Drop the files in `assets/` (SVG preferred).
2. Replace `.brand-mark` and the wordmark in the header with the new lockup.
3. Update `favicon.svg` or point `<link rel="icon">` to the new SVG.
4. Replace `assets/social-preview.png` (1280x640) for link sharing.

## Colors

Defined once at the top of `styles.css`:

```css
--bg: #070b16;
--surface: #0c1424;
--line: #1d2a42;
--text: #e8eefb;
--muted: #9aa9c4;
--accent: #7aa2ff;
--accent-strong: #3b6bff;
```

Changing `--accent` and `--accent-strong` re-themes buttons, links, the scan
card and the scramble effect.

## Scramble effect

`script.js` resolves any element with `data-scramble` (final value in
`data-text`) from random characters. It is used for the brand and the package
names in the scan card. `?nofx=1` disables it for screenshots; reduced-motion
users always see the final text.

## Section map

`index.html` sections: hero, strip, problem, features, compare, how, security,
install, faq, final, footer. Numbers in the kickers are manual; if you add a
section, renumber the following ones.

## Honesty checklist

Keep the page truthful to the engine:

- symbol-level reachability (Go through govulncheck, JS/TS through the curated
  dataset);
- OSV matching, real CVSS v3.1, EPSS and CISA KEV;
- SARIF 2.1.0 and CycloneDX 1.5 with a dependency graph;
- `.rastro.yml` policies, baseline mode, exit code 1;
- secrets never stored, only package coordinates leave the machine;
- MIT, single binary, no telemetry.
