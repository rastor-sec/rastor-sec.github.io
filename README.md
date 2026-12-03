# rastro — landing page

Minimal, terminal-style landing page for the rastro supply-chain engine.

- One page, one column, no cards, no gradients, no tracking.
- Monospace type, phosphor green accent, subtle CRT scanlines.
- Names resolve from random characters on load and on scroll; nav labels glitch
  on hover. The effect is disabled under `prefers-reduced-motion`.
- No dependencies: plain HTML, CSS and ~100 lines of JavaScript.

## Preview

```bash
python -m http.server 8092
# http://localhost:8092
```

## Structure

```
index.html        single-page site
styles.css        terminal design system
script.js         scramble/decrypt effect, copy button
favicon.svg       minimal favicon
404.html          terminal-style not found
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
