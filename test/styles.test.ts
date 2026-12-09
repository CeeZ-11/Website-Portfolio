import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const src = fileURLToPath(new URL('../src', import.meta.url));

function styleFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return styleFiles(p);
    return /\.(astro|css)$/.test(e.name) ? [p] : [];
  });
}

describe('styles', () => {
  // A "ch" width depends on the font: before Figtree loads, the fallback font's narrower
  // characters make the box narrower, text re-wraps when Figtree arrives, and the page jumps
  // (measured CLS 0.14 on first visits). Use em or rem instead.
  it('sizes nothing in ch units', () => {
    const offenders = styleFiles(src).flatMap((f) =>
      readFileSync(f, 'utf8')
        .split('\n')
        .map((line, i) => ({ line: line.replace(/\/\*.*?\*\//g, ''), at: `${f}:${i + 1}` }))
        .filter(({ line }) => /:\s*[^;]*\b\d+(\.\d+)?ch\b/.test(line))
        .map(({ at }) => at),
    );
    expect(offenders).toEqual([]);
  });
});
