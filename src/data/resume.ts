// Summary, experience, education and skills. Shared by the home page and the printable CV (/cv).
// Experience matches the LinkedIn profile: titles, companies and dates. Newest first.
import { site } from './site';

/** The short profile at the top of the CV. */
export const summary =
  'Digital marketing analyst and web developer who makes websites fast and automates the busywork. I build and optimize sites, run technical SEO and Core Web Vitals audits, and write the TypeScript tools and automations that check hundreds of client sites every day. Before that I taught web development for four years.';

/** A company or school: its public site and the key of its logo in src/data/org-logos.ts. */
export interface Org {
  name: string;
  url: string;
  logo: string;
}

const ORGS = {
  pmw: { name: 'PMW', url: site.company.url, logo: 'pmw' },
  yesvirtual: { name: 'yesVIRTUAL', url: 'https://www.yesvirtual.com/', logo: 'yesvirtual' },
  experimentalist: { name: 'Experimentalist', url: 'https://www.experimentalist.com/', logo: 'experimentalist' },
  openfuture: { name: 'Open Future Institute', url: 'https://openfutureinstitute.org/', logo: 'openfuture' },
  mid: { name: 'MID Construction Group', url: 'https://midconstruction.com/', logo: 'mid' },
  rulewave: { name: 'Rulewave', url: 'https://www.rulewave.com/', logo: 'rulewave' },
  usls: { name: 'University of St. La Salle', url: 'https://www.usls.edu.ph/', logo: 'usls' },
  odin: { name: 'The Odin Project', url: 'https://www.theodinproject.com/', logo: 'odin' },
} satisfies Record<string, Org>;

/** Every org, for checks that cover them all. */
export const allOrgs: Org[] = Object.values(ORGS);

/** The display name for a job's employer(s), e.g. "Experimentalist & Open Future Institute". */
export const orgName = (job: Job): string => job.orgs.map((o) => o.name).join(' & ');

export interface Job {
  role: string;
  orgs: Org[];
  /** Display dates, e.g. "May 2026". */
  start: string;
  end: string | 'Present';
  /** ISO month of the start date (YYYY-MM), used for ordering. */
  startMonth: string;
  highlights: string[];
}

export const experience: Job[] = [
  {
    role: 'Digital Marketing Analyst',
    orgs: [ORGS.pmw],
    start: 'May 2026',
    end: 'Present',
    startMonth: '2026-05',
    highlights: [
      'Builds, maintains and optimizes websites in HTML, CSS, JavaScript, Liquid and Bootstrap, with a focus on technical SEO, performance, accessibility and scalability.',
      'Runs technical SEO audits, structured data, on-page SEO, internal linking, Core Web Vitals and AI search readiness, plus GTM, GA4 and Microsoft Clarity tracking work.',
      'Built the Speed Engine, a TypeScript desktop app (Electron, Playwright, Lighthouse) that explains why pages are slow and what to fix first; teammates request deep audits from Slack, run in GitHub Actions.',
      'Built Analytics Health, a daily GA4 and Google Tag Manager check across hundreds of client sites with Slack alerts, a dashboard and monthly page-view reports.',
      'Built an SEO and AI-visibility scanner, and n8n automations for Microsoft Clarity rage-click alerts and a daily industry news digest.',
      "Maintains the team's shared Playwright + axe-core QA tool and is planning a QA automation platform.",
    ],
  },
  {
    role: 'Web Developer | Digital Marketing Analyst',
    orgs: [ORGS.yesvirtual],
    start: 'Mar 2025',
    end: 'Apr 2026',
    startMonth: '2025-03',
    highlights: [
      'Built, maintained and optimized websites in HTML, CSS, JavaScript, Liquid and Bootstrap for client projects, working with the development and marketing teams.',
      'Led technical SEO: site audits, structured data, Core Web Vitals, on-page SEO, internal linking and schema validation.',
      'Managed AI/LLM search readiness through llms.txt and semantic summaries, and monitored sites with Search Console, Google Analytics and Grade.us.',
    ],
  },
  {
    role: 'Web Consultant',
    orgs: [ORGS.experimentalist, ORGS.openfuture],
    start: 'Oct 2024',
    end: 'Apr 2026',
    startMonth: '2024-10',
    highlights: [
      'Managed WordPress and client websites: updates, design adjustments, performance optimization, structured data and technical SEO support.',
    ],
  },
  {
    role: 'Monitor Engineer',
    orgs: [ORGS.mid],
    start: 'May 2024',
    end: 'Oct 2024',
    startMonth: '2024-05',
    highlights: [
      'Monitored 45+ virtual sessions and built tracking and reporting systems to improve operational efficiency.',
    ],
  },
  {
    role: 'Logistics Coordinator',
    orgs: [ORGS.rulewave],
    start: 'Sep 2021',
    end: 'Jun 2023',
    startMonth: '2021-09',
    highlights: [
      'Optimized supply chain operations, analyzed reports and implemented process improvements.',
    ],
  },
  {
    role: 'Information Technology Teacher',
    orgs: [ORGS.usls],
    start: 'Jul 2017',
    end: 'Apr 2021',
    startMonth: '2017-07',
    highlights: [
      'Taught web development fundamentals (HTML, CSS, JavaScript, PHP) and guided student IT research.',
    ],
  },
];

export interface School {
  name: string;
  org: Org;
  dates: string;
  detail: string;
  /** Extra context shown in the hover preview. */
  more: string;
}

export const education: School[] = [
  {
    name: 'The Odin Project',
    org: ORGS.odin,
    dates: 'Nov 2023 – Present',
    detail: 'Full-stack web development. Front-end path complete; now on the back-end path.',
    more: 'A free, project-based course I follow in my own time. The small apps under Earlier work were built along the way.',
  },
  {
    name: 'University of St. La Salle',
    org: ORGS.usls,
    dates: 'Jun 2013 – Mar 2017',
    detail: 'BS Information Technology, major in Web and Mobile Development.',
    more: 'I came back after graduating to teach IT there for four years, from 2017 to 2021.',
  },
];

export interface SkillGroup {
  name: string;
  skills: string[];
  /** One or two sentences on how I use them, shown in the hover preview. */
  blurb: string;
}

export const skills: SkillGroup[] = [
  {
    name: 'Performance & SEO',
    skills: [
      'Core Web Vitals',
      'Lighthouse',
      'PageSpeed Insights & CrUX',
      'JSON-LD',
      'AI search readiness',
      'Search Console',
    ],
    blurb:
      'Finding why a page is slow and fixing what matters first, plus the technical SEO and structured data that help Google and AI search understand a site.',
  },
  {
    name: 'Automation & AI',
    skills: ['n8n', 'GitHub Actions', 'Slack apps', 'Claude Code', 'Cursor', 'Gemini & OpenAI APIs'],
    blurb:
      'Turning repeated checks into scheduled jobs and Slack alerts, so the team hears about problems before clients do.',
  },
  {
    name: 'Front-end',
    skills: ['TypeScript', 'JavaScript', 'React', 'Astro', 'HTML & CSS', 'Liquid', 'Tailwind', 'three.js'],
    blurb:
      'Building and maintaining client websites and the dashboards for my own tools, including this site.',
  },
  {
    name: 'Back-end & hosting',
    skills: ['Node.js', 'Electron', 'SQLite', 'Cloudflare Workers & D1', 'Vercel'],
    blurb: 'Small, cheap back ends: desktop apps, serverless APIs and static hosting that stay fast and simple.',
  },
  {
    name: 'Testing & analytics',
    skills: ['Playwright', 'axe-core', 'Vitest', 'GA4', 'Tag Manager', 'Microsoft Clarity'],
    blurb:
      'Automated browser checks for broken links, accessibility and layout, and making sure analytics tracking keeps working.',
  },
];
