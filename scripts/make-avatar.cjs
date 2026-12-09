/* eslint-disable @typescript-eslint/no-require-imports */
// Makes the 32x32 pixel-art avatar (src/assets/avatar.svg) from the profile photo, on this PC.
// The silhouette and lighting come from the photo; the palette is fixed and the eyes, nose and
// smile are placed by hand at their grid positions. Tuned for src/assets/profile-large.webp
// (400x500, olive backdrop): a different photo needs the crop and feature positions adjusted.
//
//   node scripts/make-avatar.cjs src/assets/profile-large.webp src/assets/avatar.svg
// Also writes avatar-features.svg next to it: the eyes, brows, nose and smile on their own.
const sharp = require('sharp');
const fs = require('fs');

const [input, output] = process.argv.slice(2);
const N = 32;
const CROP = { left: 40, top: 30, width: 320, height: 320 };

const P = {
  capDark: '#151418',
  cap: '#24232a',
  capLight: '#34333c',
  hair: '#120e0c',
  skinShadow: '#a0643f',
  skin: '#c98758',
  skinLight: '#e0a473',
  brow: '#6b3d25',
  eye: '#1c110b',
  teeth: '#f4eee6',
  mouth: '#5a2418',
  lip: '#94503a',
  shirtDark: '#141c33',
  shirt: '#1d2a4c',
  shirtLight: '#2a3a63',
};

const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const hsv = ([r, g, b]) => {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, max ? d / max : 0, max];
};

(async () => {
  // Backdrop mask at full resolution (olive, matches its row's edge colour, outside the face).
  const S = CROP.width;
  const data = await sharp(input).extract(CROP).median(5).removeAlpha().raw().toBuffer();
  const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
  const avg = (list) => [0, 1, 2].map((c) => list.reduce((s, p) => s + p[c], 0) / list.length);
  const rowRef = [];
  for (let y = 0; y < S; y++) {
    const side = (x0) => avg(Array.from({ length: 10 }, (_, k) => px(y * S + x0 + k)));
    rowRef.push([side(0), side(S - 10)]);
  }
  const innerFace = (x, y) => ((x - 165) / 70) ** 2 + ((y - 185) / 95) ** 2 <= 1;
  const looksBg = (i) => {
    const x = i % S, y = (i / S) | 0;
    if (innerFace(x, y)) return false;
    const [l, r] = rowRef[y];
    const t = x / (S - 1);
    const ref = [0, 1, 2].map((c) => l[c] * (1 - t) + r[c] * t);
    const p = px(i);
    const [h, s] = hsv(p);
    return Math.hypot(p[0] - ref[0], p[1] - ref[1], p[2] - ref[2]) < 34 && h >= 30 && h <= 80 && s > 0.2;
  };
  const isBg = new Uint8Array(S * S);
  const queue = [];
  for (let x = 0; x < S; x++) queue.push(x, (S - 1) * S + x);
  for (let y = 0; y < S; y++) queue.push(y * S, y * S + S - 1);
  while (queue.length) {
    const i = queue.pop();
    if (isBg[i] || !looksBg(i)) continue;
    isBg[i] = 1;
    const x = i % S, y = (i / S) | 0;
    if (x > 0) queue.push(i - 1);
    if (x < S - 1) queue.push(i + 1);
    if (y > 0) queue.push(i - S);
    if (y < S - 1) queue.push(i + S);
  }

  const small = await sharp(input).extract(CROP).removeAlpha().resize(N, N, { kernel: 'mitchell' }).raw().toBuffer();
  const smallMask = await sharp(Buffer.from(isBg.map((v) => (v ? 0 : 255))), { raw: { width: S, height: S, channels: 1 } })
    .resize(N, N, { kernel: 'cubic' })
    .extractChannel(0)
    .raw()
    .toBuffer();

  // Classify each grid cell.
  const grid = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const p = [small[i * 3], small[i * 3 + 1], small[i * 3 + 2]];
      const L = lum(p);
      let kind = null;
      if (smallMask[i] > 110) {
        if (y <= 11) kind = 'cap'; // above the brim it is all cap (also hides the logo)
        else if (y >= 25 && p[2] > p[0] + 8) kind = 'shirt';
        else if (L < 58 && y <= 22) kind = y <= 12 ? 'cap' : 'hair';
        else if (y >= 26) kind = 'shirt';
        else kind = 'skin';
      }
      grid.push({ x, y, kind, L, col: null });
    }
  }

  // Flat shading from the photo's own lighting: tertiles for skin, halves for cap and shirt.
  const shade = (kind, tones) => {
    const cells = grid.filter((c) => c.kind === kind);
    const Ls = cells.map((c) => c.L).sort((a, b) => a - b);
    const cuts = tones.slice(1).map((_, k) => Ls[Math.floor(((k + 1) / tones.length) * Ls.length)]);
    for (const c of cells) c.col = tones[cuts.filter((t) => c.L >= t).length];
  };
  shade('skin', [P.skinShadow, P.skin, P.skinLight]);
  shade('cap', [P.capDark, P.cap, P.capLight]);
  shade('shirt', [P.shirtDark, P.shirt, P.shirtLight]);
  for (const c of grid) if (c.kind === 'hair') c.col = P.hair;

  const set = (x, y, col, onlyIf) => {
    const c = grid[y * N + x];
    if (c && (!onlyIf || onlyIf(c))) c.col = col;
  };
  const isSkin = (c) => c.kind === 'skin';

  // Hand-placed features at the photo's positions on this grid.
  // Eye band: the brim's shadow makes rows 13-15 read as hair in the photo, which hides the eyes.
  // Treat the face part of those rows as skin, in clean tones.
  for (const y of [13, 14, 15]) {
    for (let x = 11; x <= 22; x++) {
      const c = grid[y * N + x];
      c.kind = 'skin';
      c.col = y === 15 ? P.skinLight : P.skin;
    }
  }
  const before = grid.map((c) => c.col); // what changes below is the 'features' layer
  for (const x of [12, 13, 14, 19, 20, 21]) set(x, 13, P.brow, isSkin); // brows (under the brim)
  for (const x of [13, 14, 19, 20]) set(x, 14, P.eye); // eyes, smiling squint
  set(13, 15, P.skinShadow); // lower lid hint
  set(20, 15, P.skinShadow);
  set(16, 17, P.skinShadow); // nostrils
  set(18, 17, P.skinShadow);
  set(17, 16, P.skinLight); // nose highlight
  set(14, 20, P.mouth); // smile: dark corners, teeth, lower lip
  for (const x of [15, 16, 17, 18, 19]) set(x, 20, P.teeth);
  set(20, 20, P.mouth);
  for (const x of [15, 16, 17, 18, 19]) set(x, 21, P.lip);
  set(13, 19, P.skinShadow, isSkin); // smile lines
  set(21, 19, P.skinShadow, isSkin);

  // No drawn outline: on the page the avatar is extruded into 3D, and its darker sides form the edge.

  // SVG: one rect per horizontal run of the same colour.
  const toSvg = (colOf) => {
    let rects = '';
    for (let y = 0; y < N; y++) {
      let x = 0;
      while (x < N) {
        const col = colOf(grid[y * N + x]);
        let w = 1;
        while (x + w < N && colOf(grid[y * N + x + w]) === col) w++;
        if (col) rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${col}"/>`;
        x += w;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges">${rects}</svg>`;
  };
  // Full avatar, plus the hand-placed features alone (eyes, brows, nose, smile) so the page can
  // float them slightly in front of the face for depth.
  const full = toSvg((c) => c.col);
  const features = toSvg((c) => (c.kind && c.col !== before[c.y * N + c.x] ? c.col : null));
  const featuresOut = output.replace(/\.svg$/, '-features.svg');
  fs.writeFileSync(output, full);
  fs.writeFileSync(featuresOut, features);
  console.log({ [output]: full.length, [featuresOut]: features.length });
})();
