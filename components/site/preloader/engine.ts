import { FLIGHT, newPose, pose, route } from './flight';
import { buildTejas, leading, STRIDE, TIP, trailing } from './mesh';
import { AIR_FS, AIR_VS, JET_FS, JET_VS } from './shaders';

const TRAIL = 40; // samples per wingtip
const TRAIL_MS = 460;
const MAX_PIXELS = 2.6e6;

type Canvas = HTMLCanvasElement | OffscreenCanvas;
export interface Engine {
  size(w: number, h: number, dpr: number): void;
  draw(ms: number): void;
  /** Lower the resolution one step, for devices that can't keep up. */
  ease(): void;
  /** Compile and upload everything ahead of the first frame; returns what one frame costs in ms. */
  warm(): number;
  free(): void;
}

/** Builds the whole scene once; returns null without a real GPU, where it could only stutter. */
export function createEngine(canvas: Canvas): Engine | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }) as WebGL2RenderingContext | null;
  if (!gl) return null;

  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return p;
  };
  const jetProgram = program(JET_VS, JET_FS);
  const airProgram = program(AIR_VS, AIR_FS);
  gl.flush();

  // The driver compiles while the mesh is built; only then ask about the result
  const { verts, index } = buildTejas();
  const linked = (p: WebGLProgram) => {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    const u = (n: string) => gl.getUniformLocation(p, n);
    return { p, view: u('uView'), pos: u('uPos'), rot: u('uRot'), fx: u('uFx') };
  };
  const jet = linked(jetProgram);
  const air = linked(airProgram);

  const attributes = (stride: number, sizes: number[]) => {
    let offset = 0;
    sizes.forEach((n, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, offset * 4);
      offset += n;
    });
  };

  const jetVao = gl.createVertexArray();
  gl.bindVertexArray(jetVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  attributes(STRIDE, [3, 3, 1]);

  // Vapour: two world-space ribbons rewritten in place each frame, then static veils and plume
  const trail = new Float32Array(2 * TRAIL * 2 * 6);
  const still: number[] = [];
  const airIndex: number[] = [];
  const strip = (base: number, rows: number, cols: number) => {
    for (let i = 0; i < rows - 1; i++)
      for (let j = 0; j < cols - 1; j++) {
        const q = base + i * cols + j;
        airIndex.push(q, q + 1, q + cols, q + 1, q + cols + 1, q + cols);
      }
  };
  strip(0, TRAIL, 2);
  strip(TRAIL * 2, TRAIL, 2);
  let next = TRAIL * 4;
  for (const side of [1, -1]) {
    for (let i = 0; i <= 10; i++)
      for (let j = 0; j <= 8; j++) {
        const x = 0.85 + (3.1 * i) / 10, c = j / 8;
        still.push(side * x, leading(x) - 0.25 - c * (leading(x) - trailing(x)) * 0.95, 0.36 + 0.3 * Math.sin(Math.PI * c) * (1 - i / 16), c, Math.sin((Math.PI * (i + 0.6)) / 11.2), 1);
      }
    strip(next, 11, 9);
    next += 99;
  }
  for (const turn of [0, 1]) {
    for (let i = 0; i <= 6; i++)
      for (const e of [-1, 1]) {
        const w = 0.36 * (1 - 0.55 * (i / 6)) * e;
        still.push(turn ? 0 : w, -6.7 - (i / 6) * 2.6, turn ? w : 0, e, 1 - i / 6, 2);
      }
    strip(next, 7, 2);
    next += 14;
  }
  const airVao = gl.createVertexArray();
  gl.bindVertexArray(airVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, trail.byteLength + still.length * 4, gl.DYNAMIC_DRAW);
  gl.bufferSubData(gl.ARRAY_BUFFER, trail.byteLength, new Float32Array(still));
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(airIndex), gl.STATIC_DRAW);
  attributes(6, [3, 3]);

  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const now = newPose(), past = newPose();
  let path = route(1, 1), halfW = 1, halfH = 1, cssW = 1, cssH = 1, ratio = 1, quality = 1;

  const fit = () => {
    const k = Math.min(ratio, 1.75, Math.sqrt(MAX_PIXELS / (cssW * cssH))) * quality;
    canvas.width = Math.max(1, Math.round(cssW * k));
    canvas.height = Math.max(1, Math.round(cssH * k));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const ribbons = (ms: number) => {
    for (let tip = 0; tip < 2; tip++) {
      const sx = tip ? -TIP[0] : TIP[0];
      let o = tip * TRAIL * 12, px = 0, py = 0;
      for (let i = 0; i < TRAIL; i++) {
        const age = i / (TRAIL - 1);
        pose(ms - age * TRAIL_MS, path, past);
        const r = past.r;
        const x = past.p[0] + r[0] * sx + r[3] * TIP[1] + r[6] * TIP[2];
        const y = past.p[1] + r[1] * sx + r[4] * TIP[1] + r[7] * TIP[2];
        const z = past.p[2] + r[2] * sx + r[5] * TIP[1] + r[8] * TIP[2];
        const dx = i ? px - x : r[3], dy = i ? py - y : r[4], l = Math.hypot(dx, dy) || 1;
        const w = 0.035 + age * 0.3;
        const a = (0.2 + 0.5 * past.g) * (1 - age) ** 1.5;
        for (let e = -1; e < 2; e += 2) {
          trail[o++] = x - (dy / l) * w * e;
          trail[o++] = y + (dx / l) * w * e;
          trail[o++] = z;
          trail[o++] = e;
          trail[o++] = a;
          trail[o++] = 0;
        }
        px = x;
        py = y;
      }
    }
  };

  const draw = (ms: number) => {
    pose(ms, path, now);
    ribbons(ms);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const exit = Math.max(0, now.s - 0.62) / 0.38;
    for (const pass of [jet, air]) {
      gl.useProgram(pass.p);
      gl.uniform4f(pass.view, halfW, halfH, halfH * 3.4, 1 + 0.16 * exit * exit);
      gl.uniform3fv(pass.pos, now.p);
      gl.uniformMatrix3fv(pass.rot, false, now.r);
      gl.uniform4f(pass.fx, Math.max(0, now.g - 0.35) * 1.5, 0.35 + 0.65 * Math.min(1, exit * 1.6), ms / 1000, 0);
    }
    gl.useProgram(jet.p);
    gl.bindVertexArray(jetVao);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    gl.useProgram(air.p);
    gl.bindVertexArray(airVao);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, trail);
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    gl.drawElements(gl.TRIANGLES, airIndex.length, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
  };

  return {
    size(w, h, dpr) {
      cssW = w;
      cssH = h;
      ratio = dpr;
      // Metres visible: the jet fills about half the short side, whichever way the screen is held
      halfH = Math.max(12.5, (9.2 * h) / w);
      halfW = (halfH * w) / h;
      path = route(halfW, halfH);
      fit();
    },
    draw,
    ease() {
      if (quality < 0.5) return;
      quality *= 0.72;
      fit();
    },
    warm() {
      const pixel = new Uint8Array(4);
      let t = 0;
      for (let i = 0; i < 2; i++) {
        t = performance.now();
        draw(FLIGHT * 0.5);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); // waits for the GPU
      }
      t = performance.now() - t;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      return t;
    },
    free() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

const TOO_SLOW = 60; // ms a frame: software rendering, not worth watching

/**
 * Plays the flight once. `onStart` receives the wall-clock time of the first frame,
 * or -1 when this machine can't draw it smoothly.
 */
export function fly(engine: Engine, onStart: (epoch: number) => void) {
  const raf: (f: (t: number) => void) => number = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f) => setTimeout(() => f(performance.now()), 16) as unknown as number;
  let start = 0, last = 0, slow = 0, stopped = false;
  if (engine.warm() > TOO_SLOW) {
    onStart(-1);
    return () => {};
  }
  const frame = (t: number) => {
    if (stopped) return;
    if (!start) {
      start = t;
      onStart(performance.timeOrigin + performance.now());
    }
    // Three late frames in a row: trade resolution for smoothness
    slow = last && t - last > 23 ? slow + 1 : 0;
    if (slow > 2) {
      engine.ease();
      slow = 0;
    }
    last = t;
    engine.draw(t - start);
    if (t - start < FLIGHT + 120) raf(frame);
  };
  raf(frame);
  return () => {
    stopped = true;
  };
}
