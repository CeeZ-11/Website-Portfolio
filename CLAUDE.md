# Website-Portfolio

Seamor Estrabon's personal portfolio, aimed at hiring managers. Live since 2026-12-10 at
https://website-portfolio-nine-beige.vercel.app: Vercel deploys `main` to production and builds a
private preview for every other pushed branch. Decisions: `docs/decisions.md`.

## Stack and commands
- Astro 7 + TypeScript (strictest), static output, hosted on Vercel (no adapter).
- `npm run dev` (http://localhost:4321), `npm run build` (to `dist/`), `npm run check` (astro check + eslint + vitest). Run `check` before saying a step is done or committing.
- Node >= 22.23.4. TypeScript is pinned to `~6.0`: `@astrojs/check` and typescript-eslint don't support TS 7 yet.

## Where things live
- `src/data/site.ts`: name, contact, links, time zone. The one source of truth for personal details.
- `src/styles/tokens.css`: colours (dark default, light via OS or `data-theme`), type, spacing. Use tokens, not raw values.
- `src/layouts/Base.astro`: meta tags, fonts (self-hosted Fontsource: Figtree + JetBrains Mono), theme bootstrap.
- `public/demos/`: standalone work demos served as-is. Four are demo builds of the real dashboards, made in each tool's own repo and copied in whole (see the 2026-12-09 demos decision); never edit them here. Site QA's data is rebuilt only with `scripts/build-site-qa-demo.mjs` (it enforces the blocklist).
- `test/`: Vitest, node environment, no network.

## Rules
- Public contact details are email, LinkedIn, GitHub and city only. Never add phone, birthdate or Facebook (a test enforces this).
- Rentvine/PMW case studies go live only after the owner confirms manager approval.
- Design is inspired by lashacommits.com (spacing, type, structure). Don't copy its content, avatar or game.
- Commit and push only when the owner asks. Repo owner: CeeZ-11.

## Gotchas
- `.gitattributes` forces LF line endings; Windows CRLF used to break exact-match tests.
- Judge speed numbers on the production build (`npm run build` then `npx astro preview --port 4322`), not the dev server.
- A hidden Claude browser pane doesn't paint: the badge's INP reads ~500 ms and LCP shows "n/a" (loads in a hidden tab are ignored, like Google's web-vitals). Check speed numbers with the pane visible. To check motion or speed reliably, drive the installed Edge with `playwright-core` (`chromium.launch({ channel: 'msedge' })`, no browser download); the first load after launch is cold and slow, judge loads 2+.
- The avatar is a voxel bust built in code (`src/lib/voxel-avatar.ts`): edit its shapes and colours there. `Avatar3D.astro` draws it on a canvas; copies with `follow` (hero, top bar, contact card, 404) turn toward the mouse while on screen; small copies use `head` to zoom in on the face.
- Don't size boxes in `ch`: the fallback font's characters are narrower, so text re-wraps when Figtree loads and the page jumps (was CLS 0.14 on first visits). Use `em`/`rem`; `test/styles.test.ts` enforces it.
- The footer says "No trackers, no cookies". If analytics or cookies are ever added, change it.
