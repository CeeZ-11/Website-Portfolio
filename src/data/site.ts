// Single source of truth for who the site is about and how to reach them.
// Only public details live here (see docs/decisions.md 2026-12-09): no phone, birthdate or Facebook.

export const site = {
  name: 'Seamor Estrabon',
  role: 'Web developer: fast sites and automated busywork',
  description:
    'Seamor Estrabon is a web developer who makes websites fast and automates the busywork: web performance, technical SEO and internal tools.',
  url: 'https://website-portfolio-nine-beige.vercel.app',
  email: 'seamorestrabon@gmail.com',
  location: { city: 'Bacolod', country: 'Philippines', timeZone: 'Asia/Manila' },
  /** Current employer, linked in the intro (icon: src/assets/logos/pmw.png). */
  company: { name: 'Property Manager Websites', url: 'https://www.propertymanagerwebsites.com/' },
  links: {
    linkedin: 'https://www.linkedin.com/in/seamor-estrabon-771247172/',
    github: 'https://github.com/CeeZ-11',
  },
  googleSiteVerification: '9Yo7xg9nT-3oN_DG10ZrYcj1iRheLozpcHEch2h-d60',
} as const;
