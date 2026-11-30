# Deploy Guide — nafeeshaider.vercel.app

The site is a **Vite + React (JavaScript)** single page, deployed on **Vercel**
from the `main` branch of
[`HaiderNafees/NafeesHaider`](https://github.com/HaiderNafees/NafeesHaider).
Pushing to `main` triggers a production build automatically.

---

## Local development

```bash
npm install
npm run dev       # http://localhost:5174
npm run build     # production build → dist/
npm run preview   # serve the built site locally
```

## Vercel build settings

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |
| Node version | 20.19+ (declared in `package.json` engines) |

No environment variables are required.

## What is dynamic

- **GitHub section** — reads the public GitHub API in the browser
  (`api.github.com`), caches the response in `sessionStorage` for 30 minutes,
  and falls back to a verified snapshot if the API is unavailable or
  rate-limited. No token is used or exposed.
- **Contact form** — posts JSON directly to Formspree
  (`https://formspree.io/f/mgvaklqo`). No server or key is required.
- **Project previews** — local screenshots of the live deployments in
  `public/work/`, captured in November 2026. Refresh them when a project's
  homepage changes.

## Notes

- Design tokens, type and layout live in `src/index.css`. The site uses a
  hand-written CSS system — no Tailwind or PostCSS plugin step.
- All copy and project facts are in `src/data/portfolio.js` — keep it in sync
  with the repositories.
- `public/404.html` is served by Vercel for unknown paths and follows the
  device colour scheme.
- Themes default to `prefers-color-scheme`; the header toggle stores an
  explicit choice under the `nh-theme` key. A pre-paint script in `index.html`
  applies it before React mounts, so there is no wrong-theme flash.
- `prefers-reduced-motion` disables the marquee, drift motion and reveal
  transitions.
- `source-map-js` is pinned to `1.2.1` via `overrides`: the 1.2.4 release hangs
  on `require` under Node 24, which blocks the tooling from loading.

## Rollback

Vercel keeps every deployment. In the dashboard:
**Deployments → choose a previous build → ⋯ → Promote to Production.**
The previous design is preserved on the `main` history and on the
`redesign/editorial-2026` branch.
