import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { work } from '../src/data/work.js';
import { allEarlier } from '../src/data/earlier.js';
import { experience, education, allOrgs } from '../src/data/resume.js';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));

describe('featured work', () => {
  it('has unique slugs', () => {
    const slugs = work.map((w) => w.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('links every live demo to a file that exists in public/', () => {
    for (const item of work.filter((w) => w.status === 'live demo')) {
      expect(item.demoUrl, item.title).toMatch(/^\/demos\//);
      expect(existsSync(publicDir + item.demoUrl.slice(1)), item.demoUrl).toBe(true);
    }
  });
});

describe('earlier work', () => {
  it('has unique slugs and at least one tag each', () => {
    const slugs = allEarlier.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of allEarlier) expect(p.tags.length, p.title).toBeGreaterThan(0);
  });

  it('uses https links only', () => {
    for (const p of allEarlier) {
      expect(new URL(p.url).protocol, p.title).toBe('https:');
    }
  });
});

describe('experience', () => {
  it('is listed newest first', () => {
    const months = experience.map((j) => j.startMonth);
    expect(months).toEqual([...months].sort().reverse());
  });

  it('has only one current role', () => {
    expect(experience.filter((j) => j.end === 'Present')).toHaveLength(1);
  });
});

describe('companies and schools', () => {
  it('every job and school names at least one org', () => {
    for (const j of experience) expect(j.orgs.length, j.role).toBeGreaterThan(0);
    for (const s of education) expect(s.org, s.name).toBeDefined();
  });

  it('every org links to an https site and has its logo file', () => {
    for (const o of allOrgs) {
      expect(o.url, o.name).toMatch(/^https:\/\//);
      const file = fileURLToPath(new URL(`../src/assets/logos/${o.logo}.png`, import.meta.url));
      expect(existsSync(file), `${o.name} logo`).toBe(true);
    }
  });
});
