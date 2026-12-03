# Rastro — landing page

Static marketing site for the Rastro supply-chain engine. No build step, no
dependencies, no tracking.

## Preview locally

```bash
python -m http.server 8092
# open http://localhost:8092
```

Any static server works (`npx serve`, `php -S`, etc.).

## Structure

```
index.html        landing page
styles.css        design system and layout
script.js         nav, tabs, copy buttons, reveal, scroll spy
assets/           logo, wordmark and social preview
404.html          not-found page
robots.txt        crawler rules (update the sitemap URL)
sitemap.xml       single-URL sitemap (update the domain)
BRAND.md          what to change when the name/domain is decided
```

## Deploy

### Cloudflare Pages

1. Push this folder to a repository.
2. Cloudflare Pages → *Create a project* → connect the repository.
3. Build command: none. Output directory: `/`.
4. Add the custom domain (`rastro.one` or the chosen one) in *Custom domains*.

### Vercel

```bash
npx vercel --prod
```

Framework preset: **Other**. Output directory: `.`.

### GitHub Pages

1. Push the folder to a repository.
2. Settings → Pages → *Deploy from a branch* → `main` / root.

## Notes

- The site is intentionally dependency-free: system fonts, plain CSS and 60 lines
  of JavaScript. It loads in one request for the HTML plus one for the CSS.
- Every claim on the page corresponds to a feature verified in the engine
  repository; keep it that way.
- `BRAND.md` lists every place where the product name, tagline and domain
  appear, for when the final name is decided.
