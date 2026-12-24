/** The manoeuvre: up from below in a weave, a barrel roll, a moment's float, then a burner climb away. */
export const FLIGHT = 2050; // ms until the jet is gone
export const REVEAL = 1240; // when the paper starts to lift in its wake
export const LIFT = 830; // how long the paper takes to clear

const ROLL_FROM = 0.18, ROLL_FOR = 0.5; // share of the flight spent rolling
const RADIUS = 0.7; // metres from the corkscrew's axis
const H = 0.004; // step for derivatives
const LEAD = 0.045; // the bank leads the turn by this much
const EVEN = 0.055; // and is averaged over this span, so it never jerks

export interface Pose {
  p: Float32Array; // position
  r: Float32Array; // columns: right, forward, up
  g: number; // turn load, 0 to 1
  s: number; // progress, 0 to 1
  roll: number; // roll rate, -1 to 1
  burn: number; // afterburner, 0 to 1
}
export const newPose = (): Pose => ({ p: new Float32Array(3), r: new Float32Array(9), g: 0, s: 0, roll: 0, burn: 0 });

/** Control points for a uniform cubic B-spline: position, velocity and acceleration are all continuous. */
export function route(w: number, h: number) {
  const k = h / 12.5; // depth follows the camera distance
  return new Float64Array([
    -0.3 * w, -1.55 * h - 10, 17 * k,
    -0.3 * w, -1.0 * h - 6, 16 * k,
    -0.14 * w, -0.64 * h, 13 * k,
    0.1 * w, -0.16 * h, 9 * k,
    0.1 * w, 0.28 * h, 6 * k,
    -0.04 * w, 0.72 * h, -2 * k,
    -0.1 * w, 1.4 * h + 3, -18 * k,
    -0.04 * w, 2.6 * h + 10, -42 * k,
    0 * w, 4.4 * h + 20, -74 * k,
  ]);
}

const clamp = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t);
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** Quick in, a touch of float through the roll, then away hard. */
const pace = (s: number) => (s + (0.12 * Math.sin(2 * Math.PI * s)) / (2 * Math.PI) + 0.22 * s ** 5) / 1.22;
const rolled = (s: number) => 2 * Math.PI * ease(clamp((s - ROLL_FROM) / ROLL_FOR));

/** Position at `s` into `o`; the corkscrew keeps the lift pointing at its axis, as a real barrel roll does. */
function at(s: number, path: Float64Array, o: Float64Array, corkscrew: boolean) {
  const spans = path.length / 3 - 3;
  const x = pace(s) * spans;
  const i = Math.max(0, Math.min(spans - 1, Math.floor(x)));
  const t = x - i, t2 = t * t, t3 = t2 * t, q = i * 3;
  const a = 1 - 3 * t + 3 * t2 - t3, b = 4 - 6 * t2 + 3 * t3, c = 1 + 3 * t + 3 * t2 - 3 * t3;
  for (let k = 0; k < 3; k++) o[k] = (a * path[q + k] + b * path[q + 3 + k] + c * path[q + 6 + k] + t3 * path[q + 9 + k]) / 6;
  if (corkscrew) {
    const f = rolled(s);
    o[0] += RADIUS * Math.sin(f);
    o[2] += RADIUS * (1 - Math.cos(f));
  }
}

const A = new Float64Array(3), B = new Float64Array(3), C = new Float64Array(3);

export function pose(ms: number, path: Float64Array, out: Pose) {
  const s = ms / FLIGHT, r = out.r;

  // Sideways pull just ahead on the underlying path sets the bank
  at(s + LEAD - EVEN, path, A, false);
  at(s + LEAD, path, B, false);
  at(s + LEAD + EVEN, path, C, false);
  const side = (A[0] - 2 * B[0] + C[0]) / (EVEN * EVEN);
  const climb = (C[1] - A[1]) / (2 * EVEN);
  const bank = -1.15 * Math.tanh((side / climb) * 0.55);

  at(s - H, path, A, true);
  at(s, path, B, true);
  at(s + H, path, C, true);
  let fx = C[0] - A[0], fy = C[1] - A[1], fz = C[2] - A[2];
  const step = Math.hypot(fx, fy, fz);
  fx /= step; fy /= step; fz /= step;
  const ax = A[0] - 2 * B[0] + C[0], ay = A[1] - 2 * B[1] + C[1], az = A[2] - 2 * B[2] + C[2];
  const pull = ax * fx + ay * fy + az * fz;
  const turn = Math.hypot(ax - pull * fx, ay - pull * fy, az - pull * fz) / (step * 0.5 * H);
  out.g = Math.tanh(turn * 0.16);

  // Top towards the viewer, then rolled about the flight path
  let ux = -fz * fx, uy = -fz * fy, uz = 1 - fz * fz;
  const l = Math.hypot(ux, uy, uz);
  ux /= l; uy /= l; uz /= l;
  const roll = rolled(s) + bank, c = Math.cos(roll), n = Math.sin(roll);
  // left = up x forward
  const qx = ux * c + (uy * fz - uz * fy) * n, qy = uy * c + (uz * fx - ux * fz) * n, qz = uz * c + (ux * fy - uy * fx) * n;
  // Nose held slightly inside the flight path under load
  const aoa = 0.03 + 0.15 * out.g, m = Math.hypot(1, aoa);
  r[3] = (fx + qx * aoa) / m; r[4] = (fy + qy * aoa) / m; r[5] = (fz + qz * aoa) / m;
  r[6] = (qx - fx * aoa) / m; r[7] = (qy - fy * aoa) / m; r[8] = (qz - fz * aoa) / m;
  // right = forward x up
  r[0] = r[4] * r[8] - r[5] * r[7];
  r[1] = r[5] * r[6] - r[3] * r[8];
  r[2] = r[3] * r[7] - r[4] * r[6];
  out.p[0] = B[0]; out.p[1] = B[1]; out.p[2] = B[2];
  out.s = s;
  out.roll = (rolled(s + H) - rolled(s - H)) / (2 * H * 23.6);
  out.burn = ease(clamp((s - 0.5) / 0.2));
}
