// The browser-tab icon, generated at build time from the same voxel model as the page avatar.
import type { APIRoute } from 'astro';
import { avatarSvg } from '../lib/voxel-avatar';

export const GET: APIRoute = () =>
  new Response(avatarSvg(32, { zoom: 1.45, background: '#1a1714' }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
