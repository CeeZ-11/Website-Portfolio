# Decisions

## 2026-12-09: Interface sounds

- Chose: short click and hover sounds made with Web Audio (no audio files), on by default, with a speaker toggle in the top bar that is saved in localStorage.
- Instead of: no sounds (the earlier launch rule).
- Why: the owner wants the playful feel of the reference site; synthesized tones cost nothing to load and cannot play before the visitor's first click.
- Revisit if: visitors or recruiters find it annoying, or it hurts INP.

## 2026-12-09: Portfolio rebuild

Agreed in a plan review before any building started.

### Goal and audience
- **Audience:** hiring managers and recruiters for remote roles.
- **Positioning:** web developer who makes sites fast and automates the busywork (web performance + automation).

### Build
- **Fresh rebuild:** new design and new code. Content, images and the 5 work demos (`public/demos/`) carry over.
- **Stack:** Astro + TypeScript. `npm run check` = typecheck + lint + tests.
- **Hosting:** Vercel only. Remove the GitHub Pages deploy workflow (`.github/workflows/deploy.yml`).
- **Launch:** build on a `rebuild` branch with Vercel preview links; merge to `main` when approved. Rollback = promote the previous deployment in Vercel. Old hash links (`#/about`, `#/resume`, `#/portfolio`) land on the new home page.

### Structure and content
- **Pages:** one home page (intro, numbered work list, screens wall, about/experience, contact) plus one case-study page per featured project (problem → what I built → result → live demo).
- **Work content:** launch with short demo entries. Full Rentvine/PMW case studies are published one at a time, each only after manager approval (draft: `docs/case-studies/pmw-speed-engine.md`).
- **Earlier projects:** Odin Project and mini projects go in a compact "Earlier work" list.
- **Public contact details:** email, LinkedIn, GitHub, city/country only. Phone, birthdate and Facebook are removed.
- **Resume:** a print-friendly resume page generated from the same data as the site (one source of truth), instead of a separate PDF.
- **WebMCP:** postponed until after launch; the stub's console message is removed.

### Look
Inspired by lashacommits.com (spacing, type, structure), not a copy: its avatar, game and wording are not reused.
- Narrow single column (~800px), warm near-black background, off-white text, generous spacing, light/dark toggle.
- Fonts: Figtree (text) + JetBrains Mono (labels), self-hosted.
- Elements: numbered work list with mono tags, floating bottom dock nav, screens wall of demo screenshots, Bacolod local time beside contact.
- Signature: a live speed badge showing the page's own load metrics in the visitor's browser, and an illustrated SVG avatar made from the profile photo.
- No games at launch. Sounds: changed 2026-12-09, see below.
