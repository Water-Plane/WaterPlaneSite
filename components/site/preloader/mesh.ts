/**
 * HAL Tejas Mk1, built from lofted surfaces. Metres: x right, y forward, z up.
 * Vertex layout: position 3, normal 3, material 1.
 */
export const STRIDE = 7;
export const TIP: [number, number, number] = [4.1, -3.9, 0.06];
export const SKIN = 0, WING = 1, FIN = 2, GLASS = 3, NOZZLE = 4, BURNER = 5, STORE = 6, DUCT = 7, DARK = 8;

type P3 = [number, number, number];
type Surface = (u: number, v: number) => P3;

/** Catmull-Rom through rows of [y, ...values], ordered by falling y. */
function along(keys: number[][], y: number) {
  let i = 0;
  while (i < keys.length - 2 && y < keys[i + 1][0]) i++;
  const a = keys[Math.max(0, i - 1)], b = keys[i], c = keys[i + 1], d = keys[Math.min(keys.length - 1, i + 2)];
  const t = Math.min(1, Math.max(0, (y - b[0]) / (c[0] - b[0])));
  return b.map((_, k) => {
    const m = ((c[k] - a[k]) / (c[0] - a[0])) * (c[0] - b[0]);
    const n = ((d[k] - b[k]) / (d[0] - b[0])) * (c[0] - b[0]);
    const q = t * t, r = q * t;
    return (2 * r - 3 * q + 1) * b[k] + (r - 2 * q + t) * m + (3 * q - 2 * r) * c[k] + (r - q) * n;
  });
}

export const leading = (x: number) => (x < 1.75 ? 2.35 - 1.19 * (x - 0.6) : 0.98 - 1.92 * (x - 1.75));
export const trailing = (x: number) => -4.45 + 0.07 * x;
const wingZ = (x: number) => 0.2 - 0.035 * x;

export function buildTejas() {
  const verts: number[] = [];
  const index: number[] = [];

  /** Samples a surface; normals come from its tangents and point away from `inside`. */
  const add = (nu: number, nv: number, f: Surface, mat: number, inside: (p: P3) => P3, inward = 1) => {
    const base = verts.length / STRIDE;
    const e = 1e-3;
    for (let i = 0; i <= nu; i++)
      for (let j = 0; j <= nv; j++) {
        const u = i / nu, v = j / nv;
        const p = f(u, v);
        const u0 = f(Math.max(0, u - e), v), u1 = f(Math.min(1, u + e), v), v0 = f(u, Math.max(0, v - e)), v1 = f(u, Math.min(1, v + e));
        const a = [u1[0] - u0[0], u1[1] - u0[1], u1[2] - u0[2]], b = [v1[0] - v0[0], v1[1] - v0[1], v1[2] - v0[2]];
        const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
        const c = inside(p);
        const s = (n[0] * (p[0] - c[0]) + n[1] * (p[1] - c[1]) + n[2] * (p[2] - c[2]) < 0 ? -1 : 1) * inward;
        const l = s / (Math.hypot(n[0], n[1], n[2]) || 1);
        verts.push(p[0], p[1], p[2], n[0] * l, n[1] * l, n[2] * l, mat);
        if (i < nu && j < nv) {
          const q = base + i * (nv + 1) + j;
          index.push(q, q + 1, q + nv + 1, q + 1, q + nv + 2, q + nv + 1);
        }
      }
  };

  /** Lofted tube. Keys: [y, half width, top, bottom, centre x]; `n` squares the section off. */
  const tube = (keys: number[][], nu: number, nv: number, mat: number, n = 2, side = 1, inward = 1, rake = 0) => {
    const y0 = keys[0][0], y1 = keys[keys.length - 1][0];
    const rings = new Map<number, number[]>();
    const ring = (y: number) => {
      const id = Math.round(y * 1e4);
      let k = rings.get(id);
      if (!k) rings.set(id, (k = along(keys, y)));
      return k;
    };
    add(nu, nv, (u, v) => {
      const k = ring(y0 + (y1 - y0) * u);
      const a = v * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / n;
      const x = Math.sign(c) * Math.abs(c) ** e * k[1];
      return [side * ((k[4] || 0) + x), k[0] - rake * x * (1 - u), (k[2] + k[3]) / 2 + (Math.sign(s) * Math.abs(s) ** e * (k[2] - k[3])) / 2];
    }, mat, (p) => {
      const k = ring(Math.max(Math.min(y0, y1), Math.min(Math.max(y0, y1), p[1])));
      return [side * (k[4] || 0), p[1], (k[2] + k[3]) / 2];
    }, inward);
  };

  // Fuselage: radome, forward body, spine running back to the fin, engine bay
  tube([
    [6.62, 0.015, -0.07, -0.1], [6.45, 0.1, 0.02, -0.19], [6.1, 0.2, 0.12, -0.29], [5.5, 0.32, 0.25, -0.4], [4.8, 0.42, 0.37, -0.5],
    [4, 0.49, 0.48, -0.58], [3, 0.55, 0.6, -0.64], [2, 0.64, 0.8, -0.68], [1, 0.72, 0.86, -0.71], [-0.5, 0.78, 0.84, -0.73],
    [-2, 0.77, 0.77, -0.71], [-3.5, 0.7, 0.67, -0.65], [-4.8, 0.6, 0.57, -0.57], [-5.84, 0.53, 0.52, -0.54],
  ], 56, 36, SKIN, 2.15);
  tube([[7.55, 0.012, -0.073, -0.097], [6.5, 0.024, -0.061, -0.109]], 1, 8, DARK);
  // Canopy
  tube([[4.95, 0.03, 0.37, 0.3], [4.5, 0.23, 0.62, 0.2], [3.9, 0.34, 0.89, 0.2], [3.3, 0.37, 0.99, 0.2], [2.6, 0.33, 0.95, 0.2], [1.9, 0.2, 0.84, 0.3], [1.5, 0.05, 0.8, 0.5]], 26, 28, GLASS);
  // Nozzle, with the burner recessed inside it
  tube([[-5.8, 0.505, 0.495, -0.515], [-6.2, 0.5, 0.49, -0.51], [-6.75, 0.4, 0.39, -0.41]], 6, 36, NOZZLE);
  tube([[-6.75, 0.38, 0.37, -0.39], [-6.2, 0.4, 0.39, -0.41], [-5.9, 0.02, 0.01, -0.03]].reverse(), 6, 28, BURNER, 2, 1, -1);

  for (const side of [1, -1]) {
    // Intake: outer duct, lip, dark throat, tucked under the wing root
    const mouth = [2.75, 0.27, 0.12, -0.5, 0.86];
    tube([mouth, [2, 0.31, 0.14, -0.54, 0.84], [0.5, 0.33, 0.14, -0.55, 0.78], [-1.5, 0.28, 0.12, -0.52, 0.68], [-3.4, 0.14, 0.02, -0.4, 0.55]], 22, 28, SKIN, 3.2, side, 1, 0.55);
    tube([[2.75, 0.24, 0.09, -0.47, 0.86], [1.7, 0.2, 0.05, -0.42, 0.84]], 3, 24, DUCT, 3.2, side, -1, 0.55);
    tube([[1.72, 0.21, 0.06, -0.43, 0.84], [1.7, 0.001, -0.17, -0.19, 0.84]], 1, 24, DUCT, 3.2, side);

    // Wing: cranked delta with a thin biconvex section, closed at the tip
    const xs = [0.4, 0.7, 1, 1.3, 1.55, 1.7, 1.75, 1.8, 2, 2.4, 2.8, 3.2, 3.6, 3.85, 3.97, 4.05, 4.1];
    for (const top of [1, -1])
      add(xs.length - 1, 18, (u, v) => {
        const g = u * (xs.length - 1), i = Math.min(xs.length - 2, Math.floor(g));
        const x = xs[i] + (xs[i + 1] - xs[i]) * (g - i);
        const c = v ** 1.7, chord = leading(x) - trailing(x);
        const round = x > 3.85 ? Math.sqrt(Math.max(0, 1 - ((x - 3.85) / 0.25) ** 2)) : 1;
        const h = Math.min(0.15, 0.03 * chord + 0.012) * 2.5 * c ** 0.55 * (1 - c) * round;
        return [side * x, leading(x) - c * chord, wingZ(x) + top * h - 0.05 * Math.max(0, 1 - c * 6) * (x / 4)];
      }, WING, (p) => [p[0], p[1], p[2] - top]);

    // Stores: a close-combat missile outboard, a longer one inboard
    for (const [x, y, r, len] of [[3.3, -1.75, 0.075, 2.7], [2.3, -0.35, 0.09, 3.3]]) {
      const z = wingZ(x) - 0.36;
      tube([[y, 0.004, z + 0.004, z - 0.004, x], [y - 0.16, r * 0.72, z + r * 0.72, z - r * 0.72, x], [y - 0.4, r, z + r, z - r, x], [y - len, r, z + r, z - r, x], [y - len - 0.02, 0.004, z + 0.004, z - 0.004, x]], 16, 12, STORE, 2, side);
      tube([[y - 0.75, 0.01, z + 0.34, z + 0.04, x], [y - 1, 0.045, z + 0.34, z + 0.04, x], [y - 2.1, 0.045, z + 0.34, z + 0.04, x], [y - 2.3, 0.01, z + 0.34, z + 0.04, x]], 6, 12, DARK, 3, side);
      for (const [fy, span, chord] of [[y - 0.62, 0.16, 0.24], [y - len + 0.42, 0.24, 0.42]])
        for (const a of [0.785, 2.356, 3.927, 5.498])
          add(1, 1, (u, v) => {
            const d = r * 0.8 + u * span;
            return [side * x + Math.cos(a) * d, fy - u * chord * 0.55 - v * chord * (1 - u * 0.5), z + Math.sin(a) * d];
          }, STORE, (p) => [p[0] + Math.sin(a), p[1], p[2] - Math.cos(a)]);
    }

    // Fin, one side at a time
    add(10, 12, (u, v) => {
      const c = v ** 1.5, y0 = -1.75 - 3.0 * u, chord = 3.85 - 2.65 * u;
      const h = (0.085 - 0.05 * u) * 2.5 * c ** 0.55 * (1 - c) * (u > 0.95 ? 0.4 : 1);
      return [side * h, y0 - c * chord, 0.5 + 2.4 * u + 0.12 * u * (1 - c)];
    }, FIN, (p) => [p[0] - side, p[1], p[2]]);
  }
  return { verts: new Float32Array(verts), index: new Uint16Array(index) };
}
