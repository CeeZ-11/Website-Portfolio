import { describe, expect, it } from 'vitest';
import { buildAvatar, surfaceFaces } from '../src/lib/voxel-avatar.js';

describe('voxel avatar', () => {
  const voxels = buildAvatar();

  it('is the same on every build', () => {
    expect(buildAvatar()).toEqual(voxels);
  });

  it('is symmetrical left to right, so the face never looks lopsided', () => {
    const key = (x: number, y: number, z: number) => `${x},${y},${z}`;
    const colours = new Map(voxels.map((v) => [key(v.x, v.y, v.z), v.color.join()]));
    for (const v of voxels) {
      expect(colours.get(key(-v.x, v.y, v.z)), key(v.x, v.y, v.z)).toBe(v.color.join());
    }
  });

  it('draws only outside faces, small enough to redraw every frame', () => {
    const faces = surfaceFaces(voxels);
    expect(faces.length).toBeGreaterThan(500);
    expect(faces.length).toBeLessThan(6000);
  });
});
