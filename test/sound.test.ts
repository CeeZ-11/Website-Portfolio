import { describe, expect, it } from 'vitest';
import { isSoundName, soundEnabled } from '../src/lib/sound.js';

describe('soundEnabled', () => {
  it('is on unless the visitor turned it off', () => {
    expect(soundEnabled(null)).toBe(true);
    expect(soundEnabled('on')).toBe(true);
    expect(soundEnabled('garbage')).toBe(true);
    expect(soundEnabled('off')).toBe(false);
  });
});

describe('isSoundName', () => {
  it('accepts only known sounds, so data-sound="none" stays silent', () => {
    expect(isSoundName('tap')).toBe(true);
    expect(isSoundName('pop')).toBe(true);
    expect(isSoundName('none')).toBe(false);
    expect(isSoundName(undefined)).toBe(false);
  });
});
