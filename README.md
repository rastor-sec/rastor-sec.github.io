# rastro — landing page

Professional dark landing page for the rastro supply-chain engine.

## What is here

One page with the structure that security buyers expect:

1. Hero with a product scan card (dependencies, findings, reachable, priority).
2. Trust strip: OSV, CVSS, EPSS, KEV, CycloneDX, SARIF, MIT.
3. Problem: noise, false alarms, no gate.
4. Features: symbol-level reachability, exploit intelligence, standards, policy gate.
5. Same lockfile, different risk: the 100 vs 66 comparison.
6. How it works: scan, prioritize, gate.
7. Security: what leaves the machine, secret redaction, determinism.
8. Install: CLI, Docker and GitHub Action tabs.
9. FAQ with native `<details>`.
10. Final CTA and a four-column footer.

Design: dark navy, blue accent (`#7aa2ff` / `#3b6bff`), sans-serif prose,
monospace labels and code. No dependencies, no build step, no tracking.

The brand and the package names in the scan card resolve from random characters
on load. Add `?nofx=1` to the URL (or enable reduced motion) to disable it.

## Preview

```bash
python -m http.server 8092
# http://localhost:8092
# http://localhost:8092/?nofx=1   (no scramble, useful for screenshots)
```

## Structure

```
index.html        landing page
styles.css        design system
script.js         scramble, tabs, copy, mobile nav
favicon.svg       blue mark
404.html          not-found page
assets/           social preview for Open Graph
BRAND.md          what to change when the final name/logo is decided
```

## Deploy

### Cloudflare Pages

1. Push this folder to a repository.
2. Cloudflare Pages → *Create a project* → connect the repository.
3. Build command: none. Output directory: `/`.
4. Add the custom domain in *Custom domains*.

### Vercel

```bash
npx vercel --prod
```

### GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / root.

## Notes

- Update `robots.txt`, `sitemap.xml` and the canonical/OG URLs when the final
  domain is chosen.
- Every claim on the page maps to a feature in the engine repository; keep it
  that way.
