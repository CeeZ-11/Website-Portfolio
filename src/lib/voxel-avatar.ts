// The avatar: a small voxel (3D pixel) bust of the owner, built from simple shapes in code and
// drawn as shaded cubes on a canvas. Hand-designed from the owner's photo (black cap, short dark
// hair, warm skin, big smile, light stubble, navy tee); nothing here is traced or copied.
// Coordinates: x to the right, y up, z toward the viewer; one unit is one cube.

export type Rgb = readonly [number, number, number];

export interface Voxel {
  x: number;
  y: number;
  z: number;
  color: Rgb;
}

const C = {
  skin: [218, 166, 122],
  skinShade: [196, 142, 102],
  jaw: [200, 148, 108],
  blush: [226, 150, 124],
  neck: [190, 134, 96],
  cap: [36, 38, 44],
  capTop: [46, 48, 56],
  brim: [58, 60, 68],
  hair: [24, 24, 28],
  brow: [40, 30, 24],
  eye: [34, 24, 20],
  shine: [255, 255, 255],
  teeth: [252, 248, 240],
  mouth: [120, 50, 44],
  nose: [204, 148, 106],
  tee: [36, 52, 96],
  teeDark: [28, 40, 76],
} as const satisfies Record<string, Rgb>;

const inEllipsoid = (
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number,
) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2 <= 1;

const HEAD = { cx: 0, cy: 16.8, cz: 0, rx: 8, ry: 8.5, rz: 7.2 } as const;
const inHead = (x: number, y: number, z: number) =>
  inEllipsoid(x, y, z, HEAD.cx, HEAD.cy, HEAD.cz, HEAD.rx, HEAD.ry, HEAD.rz);

/** The front-most cube of the head in this column: the only place features are painted. */
const frontZ = (x: number, y: number) => {
  for (let z = 10; z >= -10; z--) if (inHead(x, y, z)) return z;
  return -99;
};

const CAP_LINE = 21; // the cap covers the head from this row up
const BROW_ROW = 20;
const EYE_ROW = 17; // eyes are two rows tall: 17 and 18
const NOSE_ROW = 15;
const MOUTH_ROW = 13;

/** Face features, as a small picture on the front surface. Mirrored left/right. */
function faceColor(x: number, y: number): Rgb | null {
  const ax = Math.abs(x);
  if (y === BROW_ROW && ax >= 2 && ax <= 4) return C.brow;
  if ((y === EYE_ROW || y === EYE_ROW + 1) && (ax === 2 || ax === 3)) {
    // A white glint in the top inner corner of each eye makes it look friendly, not hollow.
    return y === EYE_ROW + 1 && ax === 2 ? C.shine : C.eye;
  }
  if (y === NOSE_ROW && ax >= 4 && ax <= 5) return C.blush;
  if ((y === NOSE_ROW || y === NOSE_ROW + 1) && x === 0) return C.nose;
  // A wide open grin: corners turned up, a row of teeth, dark mouth under it.
  if (y === MOUTH_ROW + 1 && ax === 3) return C.mouth;
  if (y === MOUTH_ROW && ax <= 2) return C.teeth;
  if (y === MOUTH_ROW - 1 && ax <= 1) return C.mouth;
  // A slightly darker chin and jaw: a hint of stubble, kept as one soft tone.
  if (y <= MOUTH_ROW - 1 && y >= 10) return C.jaw;
  return null;
}

function headColor(x: number, y: number, z: number): Rgb {
  const ax = Math.abs(x);
  // Short dark hair shows under the cap at the sides and back.
  if (y >= 15 && y < CAP_LINE && (ax >= 7 || z <= -4)) return C.hair;
  if (z >= 2 && z === frontZ(x, y)) return faceColor(x, y) ?? C.skin;
  if (ax >= 5 && y <= 12) return C.jaw;
  return C.skin;
}

/** Build the bust. Pure: same voxels every call. */
export function buildAvatar(): Voxel[] {
  const map = new Map<string, Voxel>();
  const put = (x: number, y: number, z: number, color: Rgb) => {
    map.set(`${x},${y},${z}`, { x, y, z, color });
  };

  for (let y = 0; y <= 28; y++) {
    for (let x = -13; x <= 13; x++) {
      for (let z = -10; z <= 13; z++) {
        // Shoulders and chest: a wide rounded block that narrows at the top.
        if (y <= 5) {
          const rx = y >= 5 ? 10 : y >= 4 ? 11.6 : 12.4;
          if ((x / rx) ** 2 + (z / 5) ** 2 <= 1) {
            const collar = y >= 4 && Math.abs(x) <= 3 && z >= 2;
            put(x, y, z, collar ? C.teeDark : C.tee);
          }
          continue;
        }
        // Neck.
        if (y <= 8) {
          if ((x / 3.6) ** 2 + ((z - 0.3) / 3.2) ** 2 <= 1) put(x, y, z, C.neck);
          continue;
        }
        // Cap crown: a slightly larger dome over the top of the head.
        if (
          y >= CAP_LINE &&
          inEllipsoid(x, y, z, HEAD.cx, HEAD.cy + 0.5, HEAD.cz - 0.3, HEAD.rx + 0.9, HEAD.ry + 0.6, HEAD.rz + 0.9)
        ) {
          put(x, y, z, y >= 25 ? C.capTop : C.cap);
          continue;
        }
        // Cap brim: a flat visor sticking out at the front.
        if (y === CAP_LINE && z >= 5 && (x / 7) ** 2 + ((z - 5) / 6.5) ** 2 <= 1) {
          put(x, y, z, C.brim);
          continue;
        }
        if (inHead(x, y, z)) {
          put(x, y, z, headColor(x, y, z));
          continue;
        }
        // Ears.
        if (Math.abs(x) === 9 && y >= 16 && y <= 18 && z >= -1 && z <= 1) put(x, y, z, C.skinShade);
      }
    }
  }
  // The nose tip sticks out one cube.
  put(0, NOSE_ROW, frontZ(0, NOSE_ROW) + 1, C.nose);
  return [...map.values()];
}

export interface Face {
  /** Four corners, relative to the model centre. */
  corners: Float32Array;
  normal: readonly [number, number, number];
  color: Rgb;
}

const DIRS = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
] as const;

/** Only the cube faces that touch empty space; everything inside is never drawn. */
export function surfaceFaces(voxels: Voxel[]): Face[] {
  const filled = new Set(voxels.map((v) => `${v.x},${v.y},${v.z}`));
  const ys = voxels.map((v) => v.y);
  const centreY = (Math.min(...ys) + Math.max(...ys)) / 2;
  const faces: Face[] = [];
  for (const v of voxels) {
    for (const [dx, dy, dz] of DIRS) {
      if (filled.has(`${v.x + dx},${v.y + dy},${v.z + dz}`)) continue;
      // The face sits half a cube out along its normal; its square spans the other two axes.
      const fx = v.x + dx / 2;
      const fy = v.y - centreY + dy / 2;
      const fz = v.z + dz / 2;
      const [ux, uy, uz] = dx ? [0, 0.5, 0] : [0.5, 0, 0];
      const [wx, wy, wz] = dz ? [0, 0.5, 0] : dy ? [0, 0, 0.5] : [0, 0, 0.5];
      const corners = new Float32Array([
        fx - ux - wx, fy - uy - wy, fz - uz - wz,
        fx + ux - wx, fy + uy - wy, fz + uz - wz,
        fx + ux + wx, fy + uy + wy, fz + uz + wz,
        fx - ux + wx, fy - uy + wy, fz - uz + wz,
      ]);
      faces.push({ corners, normal: [dx, dy, dz], color: v.color });
    }
  }
  return faces;
}

const LIGHT = (() => {
  const l = [-0.45, 0.75, 0.65];
  const n = Math.hypot(...l);
  return l.map((c) => c / n) as [number, number, number];
})();

/**
 * Draw the bust turned by yaw (left/right) and pitch (up/down), in radians.
 * Painter's order: far faces first, so nearer cubes cover them.
 */
/** The few canvas calls the avatar needs, so it can also be "drawn" into an SVG. */
export type Painter = Pick<
  CanvasRenderingContext2D,
  'beginPath' | 'moveTo' | 'lineTo' | 'closePath' | 'fill' | 'stroke'
> & { lineJoin: CanvasLineJoin; lineWidth: number; fillStyle: unknown; strokeStyle: unknown };

export function drawAvatar(
  ctx: Painter,
  faces: Face[],
  size: number,
  yaw: number,
  pitch: number,
  /** Above 1 zooms in on the head (for small, round frames). */
  zoom = 1,
): void {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  // Rotate around y (yaw), then x (pitch).
  const rot = (x: number, y: number, z: number): [number, number, number] => {
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
  };
  const scale = (size / 33) * zoom;
  const half = size / 2;
  // When zoomed, aim at the face rather than the middle of the bust.
  const focusY = zoom > 1 ? 4.5 : 0;
  const visible: { z: number; pts: number[]; fill: string }[] = [];

  for (const face of faces) {
    const [nx, ny, nz] = rot(...face.normal);
    if (nz <= 0.001) continue; // facing away
    const pts: number[] = [];
    let depth = 0;
    for (let i = 0; i < 12; i += 3) {
      const [x, y, z] = rot(face.corners[i]!, face.corners[i + 1]!, face.corners[i + 2]!);
      const persp = 60 / (60 - z); // a touch of perspective
      pts.push(half + x * scale * persp, half - (y - focusY) * scale * persp);
      depth += z;
    }
    // Gentle lighting: strong contrast makes the stepped cheeks look striped.
    const light = 0.78 + 0.3 * Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) - (ny < -0.5 ? 0.12 : 0);
    const [r, g, b] = face.color;
    const fill = `rgb(${Math.min(255, r * light) | 0} ${Math.min(255, g * light) | 0} ${Math.min(255, b * light) | 0})`;
    visible.push({ z: depth, pts, fill });
  }

  visible.sort((a, b) => a.z - b.z);
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(0.6, scale * 0.12); // hides hairline seams between cubes
  for (const { pts, fill } of visible) {
    ctx.beginPath();
    ctx.moveTo(pts[0]!, pts[1]!);
    ctx.lineTo(pts[2]!, pts[3]!);
    ctx.lineTo(pts[4]!, pts[5]!);
    ctx.lineTo(pts[6]!, pts[7]!);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.strokeStyle = fill;
    ctx.fill();
    ctx.stroke();
  }
}

/** Resting pose shared by the page and the generated icons. */
export const REST_POSE = { yaw: -0.32, pitch: 0.1 } as const;

/**
 * The avatar as a small pixel-art SVG (used for the favicon at build time). The 3D drawing is
 * sampled into a grid of pixels and each row is merged into runs, so the file stays a few KB.
 */
export function avatarSvg(grid: number, opts: { zoom?: number; background?: string } = {}): string {
  const SUPER = 4; // draw at 4x and sample each pixel's centre
  const size = grid * SUPER;
  const polys: { pts: number[]; fill: string }[] = [];
  let pts: number[] = [];
  const painter: Painter = {
    lineJoin: 'round',
    lineWidth: 1,
    fillStyle: '',
    strokeStyle: '',
    beginPath: () => {
      pts = [];
    },
    moveTo: (x: number, y: number) => {
      pts.push(x, y);
    },
    lineTo: (x: number, y: number) => {
      pts.push(x, y);
    },
    closePath: () => {},
    fill: () => {
      polys.push({ pts, fill: String(painter.fillStyle) });
    },
    stroke: () => {},
  };
  drawAvatar(painter, surfaceFaces(buildAvatar()), size, REST_POSE.yaw, REST_POSE.pitch, opts.zoom ?? 1);

  const inside = (p: number[], x: number, y: number) => {
    let hit = false;
    for (let a = 0, b = p.length - 2; a < p.length; b = a, a += 2) {
      const [xa, ya, xb, yb] = [p[a]!, p[a + 1]!, p[b]!, p[b + 1]!];
      if (ya > y !== yb > y && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) hit = !hit;
    }
    return hit;
  };

  const rects: string[] = [];
  for (let row = 0; row < grid; row++) {
    let runStart = 0;
    let runFill = '';
    for (let col = 0; col <= grid; col++) {
      let fill = '';
      if (col < grid) {
        const x = (col + 0.5) * SUPER;
        const y = (row + 0.5) * SUPER;
        // Painter's order: the last face covering this point is the one you see.
        for (let k = polys.length - 1; k >= 0; k--) {
          if (inside(polys[k]!.pts, x, y)) {
            fill = polys[k]!.fill;
            break;
          }
        }
      }
      if (fill !== runFill) {
        if (runFill) rects.push(`<rect x="${runStart}" y="${row}" width="${col - runStart}" height="1" fill="${runFill}"/>`);
        runStart = col;
        runFill = fill;
      }
    }
  }
  const bg = opts.background
    ? `<rect width="${grid}" height="${grid}" rx="${(grid * 0.22).toFixed(1)}" fill="${opts.background}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${grid} ${grid}" shape-rendering="crispEdges">${bg}${rects.join('')}</svg>`;
}
