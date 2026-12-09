import { describe, expect, it } from 'vitest';
import { profileJsonLd } from '../src/lib/structured-data.js';
import { site } from '../src/data/site.js';

describe('profile structured data', () => {
  const data = profileJsonLd();
  const person = data['@graph'].find((node) => node['@type'] === 'Person') as Record<string, unknown>;

  it('describes one person, linked from the profile page and website', () => {
    expect(person['name']).toBe(site.name);
    expect(person['sameAs']).toEqual([site.links.linkedin, site.links.github]);
    const ids = data['@graph'].map((node) => JSON.stringify(node));
    expect(ids.filter((n) => n.includes(`"${site.url}/#person"`))).toHaveLength(3);
  });

  it('keeps private details out', () => {
    expect(JSON.stringify(data).toLowerCase()).not.toMatch(/phone|telephone|birth|facebook|\+63/);
  });
});
