# Brand placeholders

The page uses **Rastor** and `rastor.dev` as placeholders while the final domain
and logo are decided. The engine identifiers still use `rastro` until the
repository and release are renamed (see the pending section below).

## Visual language

| Token | Value | Use |
|---|---|---|
| Background | `#000000` | page |
| Panel | `#0a0a0a` | cards, install box |
| Line | `#1b1b1b` | hairline borders and dividers |
| Text | `#f4f4f4` | headings and body |
| Muted | `#9a9a9a` | paragraphs |
| Dim | `#6b6b6b` | labels, indices |
| Magenta | `#d946ef` / `#ec4899` | hero glow only |
| Green / red | `#4ade80` / `#f87171` | reachable / not reachable |

Typography: **Inter** light (300) for headings, Inter 400 for body,
**JetBrains Mono** for labels, code and the OCR-style indices.

Our signature lives at the bottom: a **trail navigation** — a thin route line
with one stop per section that fills as you scroll — instead of a floating pill,
and a footer that closes with an oversized `rastor` wordmark and a magenta dot.
The top-right corner shows the version in mono, not an icon.

## Name and domain

| Where | What to change |
|---|---|
| `index.html` | `<title>`, meta description, OG/Twitter tags, JSON-LD `name` |
| `index.html` | header/footer/trail wordmark |
| `index.html` | hero `h1` and `.lede` |
| `index.html` | footer `© 2026 Rastor` |
| `index.html` | canonical, OG and Twitter URLs |
| `robots.txt`, `sitemap.xml` | domain |
| `favicon.svg` | the mark |

Search and replace:

```bash
rg -l "Rastor" .
rg -l "rastor.dev" .
```

## Logo

The current mark is a **trail**: a curved path with a dot at the end, drawn as an
inline SVG in three places (`header`, `footer`, `trail`) and in `favicon.svg`.

When the final logo exists:

1. Replace the three inline SVG blocks (same markup).
2. Replace `favicon.svg` with the new mark.
3. Regenerate `assets/social-preview.png` with `python tools/og.py`, or replace
   it with a 1280x640 image.

## Sections

`index.html` sections: hero, problem, setup, reach, compare, security, install,
faq, final, footer. The numbers in the kickers (`01`, `02`, …) are manual; if you
add a section, renumber the following ones.

## Motion

When a section enters the viewport:

- the mono kicker decrypts from random characters;
- the heading wipes in from the left, like a scan passing over the page;
- mockup rows arrive in sequence and numbers count up to their value;
- the trail fills, its scan head advances and the active stop pulses.

`?nofx=1` disables all of it (including the reveal); `prefers-reduced-motion`
does the same and keeps the page static.

## Engine identifiers (pending)

The landing is branded Rastor, but the open-source engine still ships as
`rastro`. A full rename touches all of these together:

| Identifier | Current | Target |
|---|---|---|
| Repository | `github.com/rastro-sec/engine` | `github.com/rastor-sec/engine` |
| Go module | `github.com/rastro-sec/engine` | `github.com/rastor-sec/engine` |
| Binary | `rastro` | `rastor` |
| Docker image | `ghcr.io/rastro-sec/engine` | `ghcr.io/rastor-sec/engine` |
| GitHub Action | `rastro-sec/engine@v0.1.0` | `rastor-sec/engine@v0.2.0` |
| Policy file | `.rastro.yml` | `.rastor.yml` |
| Install command | `go install .../cmd/rastro@latest` | `go install .../cmd/rastor@latest` |

The repository rename must happen on GitHub (org/repo settings) and then a new
release must be cut so the image and action exist under the new names. Until
then, the links and commands in `index.html` keep pointing to the working
`rastro` release on purpose.

## Honesty checklist

Keep the page truthful to the engine:

- symbol-level reachability (Go through govulncheck, JS/TS through the curated
  dataset);
- OSV matching, real CVSS v3.1, EPSS and CISA KEV;
- SARIF 2.1.0 and CycloneDX 1.5 with a dependency graph;
- `.rastro.yml` policies, baseline mode, exit code 1;
- secrets never stored, only package coordinates leave the machine;
- MIT, single binary, no telemetry.
