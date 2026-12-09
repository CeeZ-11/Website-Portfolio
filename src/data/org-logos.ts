// Logos for the companies and schools in resume.ts, keyed by Org.logo. Each is the org's own site
// icon, saved here (64px, transparent padding) so the page never loads anything from their sites.
import type { ImageMetadata } from 'astro';
import pmw from '../assets/logos/pmw.png';
import yesvirtual from '../assets/logos/yesvirtual.png';
import experimentalist from '../assets/logos/experimentalist.png';
import openfuture from '../assets/logos/openfuture.png';
import mid from '../assets/logos/mid.png';
import rulewave from '../assets/logos/rulewave.png';
import usls from '../assets/logos/usls.png';
import odin from '../assets/logos/odin.png';

export const orgLogos: Record<string, ImageMetadata> = {
  pmw,
  yesvirtual,
  experimentalist,
  openfuture,
  mid,
  rulewave,
  usls,
  odin,
};
