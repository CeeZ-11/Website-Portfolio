// One screenshot per featured work item, keyed by slug. Used by the screens wall and the
// work-list hover preview. Components fail the build if an item has no screenshot.
import type { ImageMetadata } from 'astro';
import speedEngine from '../assets/speed-engine-demo.webp';
import analyticsHealth from '../assets/analytics-health-demo.webp';
import visibility from '../assets/visibility-demo.webp';
import siteQa from '../assets/site-qa-demo.webp';
import commandCenter from '../assets/command-center-demo.webp';

export const screenshots: Record<string, ImageMetadata> = {
  'speed-engine': speedEngine,
  'analytics-health': analyticsHealth,
  'visibility-scanner': visibility,
  'site-qa': siteQa,
  'command-center': commandCenter,
};
