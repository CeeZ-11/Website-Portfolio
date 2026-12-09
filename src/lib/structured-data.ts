// JSON-LD for the home page: a ProfilePage about one Person, built only from src/data so it never
// disagrees with what the page shows. Public details only (a test checks this).
import { site } from '../data/site';
import { education, skills } from '../data/resume';

export function profileJsonLd() {
  const person = {
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: 'Digital Marketing Analyst',
    description: site.description,
    image: `${site.url}/og-image.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressCountry: 'PH',
    },
    sameAs: [site.links.linkedin, site.links.github],
    worksFor: { '@type': 'Organization', name: site.company.name, url: site.company.url },
    knowsAbout: skills.flatMap((group) => group.skills),
    alumniOf: education
      .filter((school) => school.name.startsWith('University'))
      .map((school) => ({ '@type': 'CollegeOrUniversity', name: school.name })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#profile`,
        url: site.url,
        name: `${site.name} | ${site.role}`,
        mainEntity: { '@id': person['@id'] },
      },
      person,
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { '@id': person['@id'] },
      },
    ],
  };
}
