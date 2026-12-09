// Rating and formatting for the live speed badge.
// Thresholds are Google's Core Web Vitals "good" / "poor" boundaries (web.dev/vitals):
//   LCP good <= 2500 ms, poor > 4000 ms
//   CLS good <= 0.1,     poor > 0.25
//   INP good <= 200 ms,  poor > 500 ms
// Page weight has no Google threshold, so it is shown without a rating (never invent one).

export type Metric = 'lcp' | 'cls' | 'inp';
export type Rating = 'good' | 'needs-improvement' | 'poor';

export const THRESHOLDS: Record<Metric, { good: number; poor: number }> = {
  lcp: { good: 2500, poor: 4000 },
  cls: { good: 0.1, poor: 0.25 },
  inp: { good: 200, poor: 500 },
};

export function rate(metric: Metric, value: number): Rating {
  const { good, poor } = THRESHOLDS[metric];
  if (value <= good) return 'good';
  if (value <= poor) return 'needs-improvement';
  return 'poor';
}

/** 812 -> "0.81 s", 2500 -> "2.5 s", 12 -> "12 ms" (INP). */
export function formatMs(ms: number, unit: 'auto' | 'ms' = 'auto'): string {
  if (unit === 'ms' || ms < 100) return `${Math.round(ms)} ms`;
  const s = ms / 1000;
  return `${s < 1 ? s.toFixed(2) : s.toFixed(1)} s`;
}

export function formatCls(value: number): string {
  return value.toFixed(value > 0 && value < 0.01 ? 3 : 2);
}

/** Bytes as KB (1 KB = 1024 bytes, like browser DevTools). */
export function formatBytes(bytes: number): string {
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export interface ShiftEntry {
  value: number;
  startTime: number;
  hadRecentInput: boolean;
}

/**
 * CLS as Google defines it: the largest "session window" of layout shifts, where a window
 * groups shifts less than 1 s apart and lasts at most 5 s. Shifts right after user input
 * don't count.
 */
export function clsFromShifts(entries: ShiftEntry[]): number {
  let max = 0;
  let current = 0;
  let windowStart = 0;
  let last = -Infinity;
  for (const e of entries) {
    if (e.hadRecentInput) continue;
    if (e.startTime - last < 1000 && e.startTime - windowStart < 5000) {
      current += e.value;
    } else {
      current = e.value;
      windowStart = e.startTime;
    }
    last = e.startTime;
    max = Math.max(max, current);
  }
  return max;
}
