// Light/dark theme choice. The saved choice wins; otherwise follow the OS setting.
// Base.astro has a tiny inline copy of the "read saved choice" step to avoid a flash on load.

export type Theme = 'light' | 'dark';

export const THEME_KEY = 'theme';

export function parseTheme(value: string | null | undefined): Theme | null {
  return value === 'light' || value === 'dark' ? value : null;
}

export function resolveTheme(saved: string | null | undefined, prefersDark: boolean): Theme {
  return parseTheme(saved) ?? (prefersDark ? 'dark' : 'light');
}

export function toggleTheme(current: Theme): Theme {
  return current === 'dark' ? 'light' : 'dark';
}
