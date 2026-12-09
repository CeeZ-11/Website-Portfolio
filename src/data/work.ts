// Featured work: tools built at work, each with a public demo in public/demos/.
// Short entries only. Full Rentvine/PMW case studies need manager approval first (docs/decisions.md).

export interface WorkItem {
  slug: string;
  title: string;
  summary: string;
  /** Mono tags shown on the right of the row, e.g. "TypeScript · Electron". */
  tags: string[];
  status: 'live demo' | 'in progress';
  /** Path under public/, served as-is. */
  demoUrl: string;
}

export const work: WorkItem[] = [
  {
    slug: 'speed-engine',
    title: 'Speed Engine',
    summary:
      'A desktop app that finds why a page is slow and what to fix first. Teammates can request deep audits from Slack.',
    tags: ['TypeScript', 'Playwright', 'Lighthouse'],
    status: 'live demo',
    demoUrl: '/demos/speed-engine/index.html',
  },
  {
    slug: 'analytics-health',
    title: 'Analytics Health',
    summary:
      'A daily check that Google Analytics and Tag Manager still work on hundreds of client sites, with Slack alerts and a team dashboard.',
    tags: ['GA4', 'GTM', 'Slack'],
    status: 'live demo',
    demoUrl: '/demos/analytics-health/index.html',
  },
  {
    slug: 'visibility-scanner',
    title: 'Visibility Scanner',
    summary:
      'SEO and AI-search checks turned into a weekly report: crawler access, sitemaps, key pages and structured data.',
    tags: ['SEO', 'AI search', 'Node.js'],
    status: 'live demo',
    demoUrl: '/demos/visibility/index.html',
  },
  {
    slug: 'site-qa',
    title: 'Site QA',
    summary: 'Automated pre-launch checks for new websites: broken links, accessibility and layout.',
    tags: ['Playwright', 'axe-core'],
    status: 'live demo',
    demoUrl: '/demos/site-qa/index.html',
  },
  {
    slug: 'command-center',
    title: 'Command Center',
    summary:
      'My own work dashboard with an AI morning briefing and a 3D character that levels up as work gets done.',
    tags: ['Cloudflare Workers', 'three.js'],
    status: 'live demo',
    demoUrl: '/demos/command-center/index.html',
  },
];
