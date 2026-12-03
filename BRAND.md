# Brand placeholders

The site is intentionally minimal and text-first, so changing the brand is a
small, contained edit.

## Name and domain

| Where | What to change |
|---|---|
| `index.html` | `<title>`, meta description, OG/Twitter tags, JSON-LD `name` |
| `index.html` | header `.brand` (`data-text` attribute and text) |
| `index.html` | hero `h1` and `.sub` |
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

The current design uses only type: the wordmark is the text `rastro` with a
blinking accent underscore. When the final logo exists:

1. Drop the files in `assets/` (SVG preferred, plus a 512x512 PNG if needed).
2. Replace the `.brand` link content with an `<img>` or inline SVG.
3. Update `favicon.svg` (or point the `<link rel="icon">` to the new file).
4. Replace `assets/social-preview.png` for link sharing.

The social preview is still referenced by the Open Graph tags; keep a 1280x640
image there even if the header uses only text.

## Colors

Defined once at the top of `styles.css`:

```css
--bg: #050607;
--text: #d5ded7;
--muted: #6f7f74;
--accent: #9bff7a;
```

Changing `--accent` changes the cursor, the hover states and the scramble color.

## Effect

`script.js` scrambles any element with `data-scramble` (and `data-text` for the
final value), plus `[data-scramble-hover]` on hover. To add another name, add
`class="scramble" data-scramble data-text="the-name"`.

## Honesty checklist

Keep the page truthful to the engine:

- symbol-level reachability (Go through govulncheck, JS/TS through the curated
  dataset);
- OSV matching, real CVSS v3.1, EPSS and CISA KEV;
- SARIF 2.1.0 and CycloneDX 1.5;
- `.rastro.yml` policies, baseline mode, exit code 1;
- secrets never stored, only package coordinates leave the machine;
- MIT, single binary, no telemetry.
