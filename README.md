<div align="center">

# Joe Kym — Portfolio

**A dark, editorial portfolio for a full-stack developer and creative technologist in Nairobi.**

[Live site](https://joekym.pages.dev) · [Selected work](https://joekym.pages.dev/work) · [About](https://joekym.pages.dev/about) · [Contact](https://joekym.pages.dev/contact)

</div>

---

## About the site

This repository is the source for [joekym.pages.dev](https://joekym.pages.dev), the personal portfolio of Joe Kym. It brings together selected work, a short account of how I build, and a direct way to start a project.

The design is dark and editorial: a near-black canvas, warm text, an electric lime accent, oversized Bricolage Grotesque display type, and motion that supports the work rather than competing with it. The site is fully responsive and respects `prefers-reduced-motion`.

## Pages

- **Home** — the introduction, selected work, services and contact call to action.
- **Work** — the full project index with case studies for each project.
- **About** — experience, principles and the story behind JoeKym Labs.
- **Contact** — a brief project form with a direct email fallback.
- **Privacy and terms** — plain-language legal pages.

## Stack

- **React 19** and **TypeScript**
- **Vite 8** with **Tailwind CSS 4**
- **Hono** on **Cloudflare Workers**
- **Cloudflare D1** for short-lived contact-form rate limits
- **EmailJS** for contact-form delivery

## Run locally

```sh
bun install
bun run dev
```

The app runs at `http://localhost:5173`.

```sh
bun run typecheck
bun test tests
bun run build
```

The production build writes static assets to `dist/client`, the Worker to `dist/portfolio/index.js`, and a Pages-ready copy to `dist/client/_worker.js`.

## Project layout

```text
src/
  app/          React pages, components and SEO helpers
  data/         Site copy, projects, services and experience
  worker/       Contact API, metadata rewriting and preview noindex
tests/          API and SEO regression tests
public/         Images and favicon
scripts/        Post-build cleanup
```

All site copy lives in `src/data/site.ts`. Contact-form secrets are server-side only: `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and the optional `EMAILJS_PRIVATE_KEY`. They are never exposed to the browser or committed here.

## Deployment

### Cloudflare Pages

The production site is deployed with Cloudflare Pages from this repository.

- **Build command:** `npm run build`
- **Build output directory:** `dist/client`
- **Production branch:** `main`

Do not use `dist` or `dist/portfolio` as the Pages output directory. `dist` has no `index.html` at its root, and `dist/portfolio` contains only the Worker bundle.

`npm run build` writes the static site to `dist/client` and copies the built Worker to `dist/client/_worker.js`. Pages uses that file as its advanced-mode Pages Function, so the Worker handles `/api/contact`, page metadata, preview noindexing and the static asset fallback.

The Pages project also needs:

- A D1 binding named `DB` for contact-form rate limiting.
- Server-side environment variables `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and the optional `EMAILJS_PRIVATE_KEY`.
- The compatibility date `2026-09-29`.

To run the Pages output locally:

```sh
npx wrangler pages dev dist/client
```

The intended production URL is **https://joekym.pages.dev**.

---

<sub>Designed and built by Joe Kym & JoeKym Labs· Nairobi, Kenya</sub>
