import { describe, expect, it } from 'vitest';
import { formatLocalTime } from '../src/lib/local-time.js';
import { site } from '../src/data/site.js';
import * as resume from '../src/data/resume.js';

describe('formatLocalTime', () => {
  it('shows Bacolod time (UTC+8) as a 24-hour clock', () => {
    const date = new Date('2026-12-09T06:18:00Z');
    expect(formatLocalTime(date, site.location.timeZone)).toEqual({
      time: '14:18',
      offset: 'GMT+8',
    });
  });

  it('rolls over midnight correctly', () => {
    const date = new Date('2026-12-09T16:05:00Z');
    expect(formatLocalTime(date, 'Asia/Manila').time).toBe('00:05');
  });
});

describe('site data', () => {
  it('keeps private details off the public site', () => {
    const text = JSON.stringify(site).toLowerCase();
    expect(text).not.toMatch(/phone|birth|facebook|\+63/);
  });

  it('keeps private details off the CV', () => {
    const text = JSON.stringify(resume).toLowerCase();
    expect(text).not.toMatch(/phone|birth|facebook|\+63/);
  });
});
