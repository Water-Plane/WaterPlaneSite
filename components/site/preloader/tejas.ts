/**
 * A small HAL Tejas, modelled by hand in metres and drawn on a 2D canvas.
 * Axes: x = right wing, y = nose, z = up. No libraries, no images.
 */
type V3 = [number, number, number];
type V2 = [number, number];

interface Face {
  p: V3[];
  /** Base lightness, 0 black to 1 white, before shading. */
  tone: number;
  /** Paint order: 0 intakes and belly, 1 wings, 2 upper body, 3 canopy, 4 fin. */
  layer: number;
  /** Closed-surface faces are dropped when they face away. */
  cull?: boolean;
  /** Fixed paint that ignores the light, for markings. */
  fill?: string;
  /** Inked outline weight in metres; 0 closes seams with the fill colour. */
  ink?: number;
}

export interface Pose {
  x: number;
  y: number;
  /** Pixels per metre. */
  scale: number;
  bank: number;
  yaw: number;
  /** Camera height above the tail, in radians: 0 looks from behind, PI/2 from above. */
  elevation: number;
}

const SAFFRON = '#ff9933';
const GREEN = '#138808';
const INK = '#0f0d0e';
const CAMERA = 46;

export const WINGTIPS: V3[] = [[-4.1, -4.3, -0.05], [4.1, -4.3, -0.05]];

// ── Mesh ────────────────────────────────────────────────────

/** y, half width, top, bottom */
type Ring = [number, number, number, number];

const BODY: Ring[] = [
  [6.7, 0.02, -0.06, -0.1],
  [6.1, 0.16, 0.1, -0.24],
  [5.2, 0.33, 0.3, -0.4],
  [4.2, 0.47, 0.47, -0.52],
  [2.9, 0.56, 0.6, -0.6],
  [1.5, 0.64, 0.8, -0.66],
  [0.2, 0.8, 0.86, -0.7],
  [-2, 0.9, 0.82, -0.72],
  [-4, 0.82, 0.74, -0.66],
  [-5.5, 0.66, 0.62, -0.56],
  [-6.2, 0.56, 0.52, -0.48],
];
const NOZZLE: Ring[] = [
  [-6.2, 0.5, 0.46, -0.42],
  [-6.95, 0.4, 0.38, -0.34],
];
const CANOPY: Ring[] = [
  [4.35, 0.03, 0.47, 0.44],
  [3.9, 0.24, 0.72, 0.42],
  [3.2, 0.35, 0.98, 0.42],
  [2.5, 0.37, 1.06, 0.45],
  [1.8, 0.31, 1.0, 0.5],
  [1.1, 0.16, 0.88, 0.6],
];

const SIDES = 18;
const ringPoint = ([y, w, top, bottom]: Ring, i: number): V3 => {
  const a = (i / SIDES) * Math.PI * 2;
  const mid = (top + bottom) / 2;
  return [Math.cos(a) * w, y, mid + Math.sin(a) * ((top - bottom) / 2)];
};

function tube(rings: Ring[], tone: number, layerOf: (upper: boolean) => number): Face[] {
  const out: Face[] = [];
  for (let r = 0; r < rings.length - 1; r++) {
    for (let i = 0; i < SIDES; i++) {
      out.push({
        p: [ringPoint(rings[r], i), ringPoint(rings[r], i + 1), ringPoint(rings[r + 1], i + 1), ringPoint(rings[r + 1], i)],
        tone,
        layer: layerOf(i < SIDES / 2),
        cull: true,
      });
    }
  }
  return out;
}

const mirror = (f: Face): Face => ({ ...f, p: f.p.map(([x, y, z]) => [-x, y, z] as V3).reverse() });
const flat = (pts: V2[], z = 0): V3[] => pts.map(([x, y]) => [x, y, z - x * 0.012]);

/** Compound delta: moderate sweep inboard of the crank, steep outboard. */
const RIGHT_WING: Face[] = [
  { p: flat([[0.6, 1.95], [2.05, 0.45], [4.1, -3.45], [4.1, -4.3], [0.6, -5]]), tone: 0.86, layer: 1, ink: 0.05 },
  // leading-edge slats
  { p: flat([[2.05, 0.45], [4.1, -3.45], [4.1, -3.72], [2.05, 0.02]], 0.01), tone: 0.97, layer: 1, ink: 0.022 },
  // elevons
  { p: flat([[0.95, -4.05], [2.5, -3.88], [2.5, -4.62], [0.95, -4.93]], 0.01), tone: 0.76, layer: 1, ink: 0.022 },
  { p: flat([[2.55, -3.88], [3.95, -3.72], [3.95, -4.33], [2.55, -4.61]], 0.01), tone: 0.76, layer: 1, ink: 0.022 },
];

/** Side intake tucked under the wing root. */
const RIGHT_INTAKE: Face[] = [
  { p: [[0.5, 2.55, 0.12], [1.12, 2.3, 0.02], [1.2, -0.6, 0], [0.5, -0.6, 0.12]], tone: 0.72, layer: 0, ink: 0.03 },
  { p: [[1.12, 2.3, 0.02], [1.05, 2.15, -0.66], [1.12, -0.6, -0.66], [1.2, -0.6, 0]], tone: 0.6, layer: 0, ink: 0.03 },
  { p: [[0.52, 2.55, 0.14], [0.66, 2.5, 0.12], [0.68, 1.2, 0.12], [0.6, 1.2, 0.14]], tone: 0.12, layer: 0 },
];

const FIN: V2[] = [[-1.5, 0.78], [-4.55, 3.55], [-5.95, 3.55], [-5.75, 0.6]];
const finSide = (pts: V2[], side: 1 | -1, off = 0): V3[] => {
  const s = pts.map(([y, z]) => [side * (0.045 + off), y, z] as V3);
  return side === 1 ? s : s.reverse();
};
const FLASH: [number, string][] = [[-4.35, SAFFRON], [-4.72, '#ffffff'], [-5.09, GREEN]];

const finFaces: Face[] = ([1, -1] as const).flatMap((side): Face[] => [
  { p: finSide(FIN, side), tone: 0.8, layer: 4, cull: true, ink: 0.05 },
  { p: finSide([[-4.98, 3.4], [-5.9, 3.4], [-5.76, 0.95], [-5.2, 0.95]], side, 0.004), tone: 0.7, layer: 4, cull: true, ink: 0.022 },
  ...FLASH.map(([y, fill]): Face => ({
    p: finSide([[y, 2.35], [y - 0.37, 2.35], [y - 0.37, 1.65], [y, 1.65]], side, 0.008),
    tone: 1, layer: 4, cull: true, fill,
  })),
]);

/** Wingtip-side missile, its nose showing ahead of the leading edge. */
const MISSILE: Face[] = tube([[-0.7, 0.02, -0.28, -0.32], [-1, 0.1, -0.2, -0.4], [-3.4, 0.1, -0.2, -0.4]], 0.92, () => 0)
  .map((f) => ({ ...f, p: f.p.map(([x, y, z]) => [x + 3.35, y, z] as V3) }));

/** Dark mouth of the nozzle with a paler flame-holder ring. */
const disc = (y: number, radius: number, tone: number): Face => ({
  p: Array.from({ length: SIDES }, (_, i) => ringPoint([y, radius, radius * 0.95 + 0.02, -radius * 0.95 + 0.02], i)).reverse(), tone, layer: 0, ink: 0.03,
});

const MESH: Face[] = [
  ...MISSILE, ...MISSILE.map(mirror),
  ...tube(NOZZLE, 0.34, () => 0),
  ...tube(BODY, 0.9, (upper) => (upper ? 2 : 0)),
  ...tube(CANOPY, 0.2, () => 3),
  ...RIGHT_INTAKE, ...RIGHT_INTAKE.map(mirror),
  ...RIGHT_WING, ...RIGHT_WING.map(mirror),
  disc(-6.95, 0.4, 0.05),
  { p: [[0.045, -5.95, 3.55], [-0.045, -5.95, 3.55], [-0.045, -5.75, 0.6], [0.045, -5.75, 0.6]], tone: 0.55, layer: 4, ink: 0.03 },
  { p: [[0.045, -4.55, 3.55], [0.045, -5.95, 3.55], [-0.045, -5.95, 3.55], [-0.045, -4.55, 3.55]], tone: 1, layer: 4, ink: 0.03 },
  ...finFaces,
];

/** Inked panel lines over the upper body. */
const ring = (y: number, w: number, top: number, bottom: number): V3[] =>
  Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI;
    return [Math.cos(a) * w, y, (top + bottom) / 2 + Math.sin(a) * ((top - bottom) / 2)];
  });
const LINES: V3[][] = [
  ring(5.2, 0.33, 0.3, -0.4),
  ring(1, 0.7, 0.83, -0.68),
  ring(-2, 0.9, 0.82, -0.72),
  ring(-4, 0.82, 0.74, -0.66),
  ring(-6.2, 0.56, 0.52, -0.48),
];
const WING_LINES: V3[][] = ([1, -1] as const).flatMap((s) => [
  flat([[0.9, -1.6], [2.98, -1.6]].map(([x, y]) => [x, y] as V2)).map(([x, y, z]) => [x * s, y, z] as V3),
  flat([[2.05, 0], [2.05, -3.9]]).map(([x, y, z]) => [x * s, y, z] as V3),
]);

// ── Drawing ─────────────────────────────────────────────────

const LIGHT: V3 = (() => {
  const l: V3 = [-0.55, 0.25, 0.8];
  const m = Math.hypot(...l);
  return l.map((n) => n / m) as V3;
})();

/** Rotates by bank then yaw, into world space. */
function rotate([x, y, z]: V3, p: Pose): V3 {
  const cb = Math.cos(p.bank), sb = Math.sin(p.bank), cy = Math.cos(p.yaw), sy = Math.sin(p.yaw);
  const x1 = x * cb + z * sb;
  const z1 = -x * sb + z * cb;
  return [x1 * cy + y * sy, -x1 * sy + y * cy, z1];
}

function project([x, y, z]: V3, p: Pose): [number, number, number] {
  const c = Math.cos(p.elevation), s = Math.sin(p.elevation);
  const depth = y * c - z * s;
  const k = (p.scale * CAMERA) / (CAMERA + depth);
  return [p.x + x * k, p.y - (y * s + z * c) * k, depth];
}

/** Screen position of a point on the jet. */
export const locate = (v: V3, p: Pose) => project(rotate(v, p), p);

function normal([a, b, c]: V3[]): V3 {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const m = Math.hypot(...n) || 1;
  return [n[0] / m, n[1] / m, n[2] / m];
}

function trace(ctx: CanvasRenderingContext2D, pts: number[][], close: boolean) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
}

export function drawJet(ctx: CanvasRenderingContext2D, pose: Pose) {
  // Direction from the jet to the camera, for culling and glints
  const eye: V3 = [0, -Math.cos(pose.elevation), Math.sin(pose.elevation)];
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const faces = MESH.map((f, i) => {
    const world = f.p.map((v) => rotate(v, pose));
    let n = normal(world);
    if (!f.cull && dot(n, eye) < 0) n = [-n[0], -n[1], -n[2]];
    const pts = world.map((v) => project(v, pose));
    return { f, i, n, pts, depth: pts.reduce((s, q) => s + q[2], 0) / pts.length };
  })
    .filter(({ f, n }) => !f.cull || dot(n, eye) > 0)
    // flat layers keep build order; closed ones sort far to near
    .sort((a, b) => a.f.layer - b.f.layer || (a.f.layer === 1 || a.f.layer === 4 ? a.i - b.i : b.depth - a.depth));

  const ink = (metres: number) => Math.max(0.6, metres * pose.scale);
  const line = (pts: V3[], w: number, colour = INK) => {
    trace(ctx, pts.map((v) => locate(v, pose)), false);
    ctx.strokeStyle = colour;
    ctx.lineWidth = ink(w);
    ctx.stroke();
  };

  // Contour: a heavier stroke under each solid leaves an even inked outline
  const contour = (which: number) => {
    ctx.strokeStyle = INK;
    ctx.lineWidth = ink(0.05) * 2;
    for (const { f, pts } of faces) if (f.layer === which && f.cull) { trace(ctx, pts, true); ctx.stroke(); }
  };

  let layer = -1;
  const after = (done: number) => {
    if (done === 1) {
      WING_LINES.forEach((l) => line(l, 0.02, 'rgba(15,13,14,0.55)'));
      roundels(ctx, pose);
    }
    if (done === 2) LINES.forEach((l) => line(l, 0.022, 'rgba(15,13,14,0.6)'));
  };

  for (const { f, n, pts } of faces) {
    while (layer < f.layer) {
      after(layer++);
      if (layer === 0 || layer === 2 || layer === 3) contour(layer);
    }
    const lit = Math.max(0, dot(n, LIGHT));
    const glint = f.layer === 3 ? Math.pow(lit, 9) * 0.75 : 0;
    const v = Math.min(1, f.tone * (0.42 + 0.64 * lit) + glint);
    const g = Math.round(255 * v);
    const colour = f.fill ?? `rgb(${g},${g},${g})`;
    trace(ctx, pts, true);
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.strokeStyle = f.ink ? INK : colour;
    ctx.lineWidth = f.ink ? ink(f.ink) : 0.7;
    ctx.stroke();
  }

  // Air-data probe, canopy bow and sill
  line([[0, 6.65, -0.08], [0, 7.5, -0.1]], 0.05);
  line(ring(3.55, 0.31, 0.88, 0.42), 0.04, '#d8d5d6');
}

function roundels(ctx: CanvasRenderingContext2D, pose: Pose) {
  for (const side of [-1, 1]) {
    for (const [r, fill] of [[0.62, SAFFRON], [0.41, '#ffffff'], [0.2, GREEN]] as const) {
      const pts = Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return locate([side * 2.62 + Math.cos(a) * r, -2.75 + Math.sin(a) * r, 0], pose);
      });
      trace(ctx, pts, true);
      ctx.fillStyle = fill;
      ctx.fill();
      if (r > 0.6) {
        ctx.strokeStyle = INK;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}
