# Website-Portfolio

Seamor Estrabon's personal portfolio, aimed at hiring managers. Being rebuilt on the `rebuild`
branch; `main` still holds the old React site that is live today. Decisions: `docs/decisions.md`.

## Stack and commands
- Astro 7 + TypeScript (strictest), static output, hosted on Vercel (no adapter).
- `npm run dev` (http://localhost:4321), `npm run build` (to `dist/`), `npm run check` (astro check + eslint + vitest). Run `check` before saying a step is done or committing.
- Node >= 22.23.4. TypeScript is pinned to `~6.0`: `@astrojs/check` and typescript-eslint don't support TS 7 yet.

## Where things live
- `src/data/site.ts`: name, contact, links, time zone. The one source of truth for personal details.
- `src/styles/tokens.css`: colours (dark default, light via OS or `data-theme`), type, spacing. Use tokens, not raw values.
- `src/layouts/Base.astro`: meta tags, fonts (self-hosted Fontsource: Figtree + JetBrains Mono), theme bootstrap.
- `public/demos/`: standalone work demos served as-is. Rebuild their data only with `scripts/build-*-demo.mjs` (they enforce the blocklist).
- `test/`: Vitest, node environment, no network.

## Rules
- Public contact details are email, LinkedIn, GitHub and city only. Never add phone, birthdate or Facebook (a test enforces this).
- Rentvine/PMW case studies go live only after the owner confirms manager approval.
- Design is inspired by lashacommits.com (spacing, type, structure). Don't copy its content, avatar or game.
- Commit and push only when the owner asks. Repo owner: CeeZ-11.

## Gotchas
- `.gitattributes` forces LF line endings; Windows CRLF used to break exact-match tests.
- Judge speed numbers on the production build (`npm run build` then `npx astro preview --port 4322`), not the dev server.
- The speed badge's INP reads ~500 ms when the Claude browser pane is hidden: the wait is for the next paint, not page code. Check INP with the pane visible.
- The footer says "No trackers, no cookies". If analytics or cookies are ever added, change it.
