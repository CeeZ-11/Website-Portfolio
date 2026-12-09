# Seamor Estrabon – Portfolio

My personal portfolio: who I am, the work I've done and live demos of the tools I build at work.

**Live:** https://website-portfolio-nine-beige.vercel.app/

> The site is being rebuilt with Astro on the `rebuild` branch. `main` still holds the current
> live React site. See `docs/decisions.md` for the plan.

## What's inside

- **Home page and case studies** built with Astro and TypeScript.
- **Work demos** in `public/demos/`, plain HTML pages served as-is:
  Speed Engine, Visibility Scanner, Analytics Health, Site QA and Command Center. Each one uses
  public sites I own or fictional sample data, never client data.

Hosted on Vercel.

## Run it locally

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run check     # typecheck + lint + tests; run before committing
```

No API keys are needed to run the site.

## Rebuilding the demo data

The `scripts/build-*-demo.mjs` scripts turn a tool's output into a demo's `data.json`. They copy only
allow-listed fields and refuse to write anything containing a word from
`scripts/demo-blocklist.local` (git-ignored; start from `scripts/demo-blocklist.example`).
