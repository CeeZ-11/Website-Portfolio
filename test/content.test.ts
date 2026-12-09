import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { work } from '../src/data/work.js';
import { earlier } from '../src/data/earlier.js';
import { experience } from '../src/data/resume.js';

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
  it('uses https links only', () => {
    for (const p of earlier.flatMap((g) => g.projects)) {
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
