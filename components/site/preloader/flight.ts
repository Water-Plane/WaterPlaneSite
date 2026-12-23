/** The manoeuvre: banked entry from lower left, one aileron roll through the turn, vertical exit. */
export const FLIGHT = 1900; // ms until the jet is gone
export const REVEAL = 1130; // when the paper starts to lift in its wake
export const LIFT = 800; // how long the paper takes to clear

export interface Pose {
  p: Float32Array; // position
  r: Float32Array; // columns: right, forward, up
  g: number; // turn load, roughly 0 to 1
  s: number; // progress, 0 to 1
}
export const newPose = (): Pose => ({ p: new Float32Array(3), r: new Float32Array(9), g: 0, s: 0 });

const V = new Float32Array(3), A = new Float32Array(3), Q = new Float32Array(3);

/** Control points for a uniform cubic B-spline (position, velocity and acceleration all continuous). */
export function route(halfW: number, halfH: number) {
  const w = halfW, h = halfH;
  return new Float32Array([
    -1.0 * w - 23, -1 * h - 8, 13,
    -0.86 * w - 5.5, -0.84 * h - 2, 11,
    -0.45 * w, -0.52 * h, 6,
    0.16 * w + 1, -0.32 * h, 2,
    0.32 * w + 2, 0.2 * h + 1, 0,
    0.2 * w + 1.5, 0.95 * h + 5, -3,
    0.12 * w + 1, 1.6 * h + 20, -8,
    0.08 * w, 2.6 * h + 40, -14,
  ]);
}

/** Quick in, a touch of float through the roll, then away hard. */
const pace = (s: number) => (s + (0.1 * Math.sin(2 * Math.PI * s)) / (2 * Math.PI) + 0.3 * s ** 5) / 1.3;
const paceRate = (s: number) => (1 + 0.1 * Math.cos(2 * Math.PI * s) + 1.5 * s ** 4) / 1.3;

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (t * 6 - 15) + 10));

export function pose(ms: number, path: Float32Array, out: Pose) {
  const s = ms / FLIGHT;
  const spans = path.length / 3 - 3;
  const x = pace(s) * spans;
  const i = Math.max(0, Math.min(spans - 1, Math.floor(x)));
  const t = x - i, t2 = t * t, t3 = t2 * t;
  for (let k = 0; k < 3; k++) {
    const a = path[i * 3 + k], b = path[i * 3 + 3 + k], c = path[i * 3 + 6 + k], d = path[i * 3 + 9 + k];
    out.p[k] = (a * (1 - 3 * t + 3 * t2 - t3) + b * (4 - 6 * t2 + 3 * t3) + c * (1 + 3 * t + 3 * t2 - 3 * t3) + d * t3) / 6;
    V[k] = (a * (-1 + 2 * t - t2) + b * (-4 * t + 3 * t2) + c * (1 + 2 * t - 3 * t2) + d * t2) / 2;
    A[k] = a * (1 - t) + b * (3 * t - 2) + c * (1 - 3 * t) + d * t;
  }
  const speed = Math.hypot(V[0], V[1], V[2]);
  const r = out.r;
  const fx = V[0] / speed, fy = V[1] / speed, fz = V[2] / speed;
  const along = A[0] * fx + A[1] * fy + A[2] * fz;
  const turn = Math.hypot(A[0] - along * fx, A[1] - along * fy, A[2] - along * fz) / speed;
  out.g = Math.min(1, turn * paceRate(s) * 0.85);

  // Top towards the viewer, then rolled about the flight path. Entry bank leans into the turn.
  let ux = -fz * fx, uy = -fz * fy, uz = 1 - fz * fz;
  const l = Math.hypot(ux, uy, uz);
  ux /= l; uy /= l; uz /= l;
  const roll = 0.72 + (2 * Math.PI - 0.72) * ease((s - 0.1) / 0.62);
  const c = Math.cos(roll), n = Math.sin(roll);
  // left = up x forward
  const lx = uy * fz - uz * fy, ly = uz * fx - ux * fz, lz = ux * fy - uy * fx;
  Q[0] = ux * c + lx * n; Q[1] = uy * c + ly * n; Q[2] = uz * c + lz * n;
  // Nose held slightly inside the flight path under load
  const aoa = 0.05 + 0.12 * out.g;
  const m = Math.hypot(1, aoa);
  for (let k = 0; k < 3; k++) {
    const f = k ? (k > 1 ? fz : fy) : fx;
    r[3 + k] = (f + Q[k] * aoa) / m;
    r[6 + k] = (Q[k] - f * aoa) / m;
  }
  // right = forward x up
  r[0] = r[4] * r[8] - r[5] * r[7];
  r[1] = r[5] * r[6] - r[3] * r[8];
  r[2] = r[3] * r[7] - r[4] * r[6];
  out.s = s;
}
