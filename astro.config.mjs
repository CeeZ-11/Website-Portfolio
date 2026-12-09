// @ts-check
import { defineConfig } from 'astro/config';

// Static site, deployed to Vercel (no adapter needed for static output).
export default defineConfig({
  site: 'https://website-portfolio-nine-beige.vercel.app',
  output: 'static',
});
