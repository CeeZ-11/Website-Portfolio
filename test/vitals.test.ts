import { describe, expect, it } from 'vitest';
import { clsFromShifts, formatBytes, formatCls, formatMs, rate } from '../src/lib/vitals.js';

describe('rate (Google thresholds)', () => {
  it('rates LCP at the boundaries', () => {
    expect(rate('lcp', 2500)).toBe('good');
    expect(rate('lcp', 2501)).toBe('needs-improvement');
    expect(rate('lcp', 4000)).toBe('needs-improvement');
    expect(rate('lcp', 4001)).toBe('poor');
  });

  it('rates CLS at the boundaries', () => {
    expect(rate('cls', 0.1)).toBe('good');
    expect(rate('cls', 0.11)).toBe('needs-improvement');
    expect(rate('cls', 0.26)).toBe('poor');
  });

  it('rates INP at the boundaries', () => {
    expect(rate('inp', 200)).toBe('good');
    expect(rate('inp', 201)).toBe('needs-improvement');
    expect(rate('inp', 501)).toBe('poor');
  });
});

describe('formatting', () => {
  it('formats times', () => {
    expect(formatMs(812)).toBe('0.81 s');
    expect(formatMs(2500)).toBe('2.5 s');
    expect(formatMs(48)).toBe('48 ms');
    expect(formatMs(312, 'ms')).toBe('312 ms');
  });

  it('formats CLS', () => {
    expect(formatCls(0)).toBe('0.00');
    expect(formatCls(0.0006)).toBe('0.001');
    expect(formatCls(0.123)).toBe('0.12');
  });

  it('formats bytes like DevTools', () => {
    expect(formatBytes(146_432)).toBe('143 KB');
    expect(formatBytes(2_621_440)).toBe('2.5 MB');
  });
});

describe('clsFromShifts (session windows)', () => {
  const shift = (value: number, startTime: number, hadRecentInput = false) => ({
    value,
    startTime,
    hadRecentInput,
  });

  it('adds shifts that happen close together', () => {
    expect(clsFromShifts([shift(0.05, 100), shift(0.05, 600)])).toBeCloseTo(0.1);
  });

  it('keeps the worst window, not the total, when shifts are far apart', () => {
    expect(clsFromShifts([shift(0.05, 100), shift(0.08, 3000)])).toBeCloseTo(0.08);
  });

  it('starts a new window after 5 seconds even if shifts keep coming', () => {
    const steady = Array.from({ length: 12 }, (_, i) => shift(0.01, i * 900));
    expect(clsFromShifts(steady)).toBeCloseTo(0.06);
  });

  it('ignores shifts caused by user input', () => {
    expect(clsFromShifts([shift(0.3, 100, true), shift(0.02, 200)])).toBeCloseTo(0.02);
  });
});
