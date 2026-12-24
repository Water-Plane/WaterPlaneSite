import { FLIGHT, newPose, pose, route } from './flight';
import { buildTejas, leading, STRIDE, TIP, trailing } from './mesh';
import { AIR_FS, AIR_VS, JET_FS, JET_VS } from './shaders';

const TRAIL = 40; // samples per wingtip
const TRAIL_MS = 340;
const MAX_PIXELS = 2.2e6;
const SMOOTH = 18; // ms a frame to aim for, counting the wait for the GPU
const TOO_SLOW = 36; // ms a frame at the lowest resolution: not worth watching

type Canvas = HTMLCanvasElement | OffscreenCanvas;
export interface Engine {
  size(w: number, h: number, dpr: number): void;
  draw(ms: number): void;
  /** Lower the resolution one step, for devices that can't keep up. */
  ease(): void;
  /** Get everything ready ahead of the first frame and pick a resolution; false if even the lowest would stutter. */
  warm(): boolean;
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
    return { p, view: u('uView'), pos: u('uPos'), rot: u('uRot'), fx: u('uFx'), el: u('uEl') };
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
  // Plume and glow face the camera; the shader places them at the nozzle
  for (let i = 0; i <= 8; i++) for (const e of [-1, 1]) still.push(e, i / 8, 0, e, 1 - i / 8, 2);
  strip(next, 9, 2);
  next += 18;
  for (const x of [-1, 1]) for (const y of [-1, 1]) still.push(x, y, 0, x, y, 3);
  strip(next, 2, 2);

  const airVao = gl.createVertexArray();
  gl.bindVertexArray(airVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, trail.byteLength + still.length * 4, gl.DYNAMIC_DRAW);
  gl.bufferSubData(gl.ARRAY_BUFFER, trail.byteLength, new Float32Array(still));
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(airIndex), gl.STATIC_DRAW);
  attributes(6, [3, 3]);

  // Smooth noise baked once: far cheaper per pixel than computing it, and mipmapped so it never shimmers
  const grain = new Uint8Array(64 * 64);
  for (let i = 0, h = 7; i < grain.length; i++) grain[i] = (h = (h * 16807) % 2147483647) >> 8;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 64, 64, 0, gl.RED, gl.UNSIGNED_BYTE, grain);
  gl.generateMipmap(gl.TEXTURE_2D);

  gl.enable(gl.DEPTH_TEST);
  gl.cullFace(gl.BACK);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const now = newPose(), past = newPose();
  let path = route(1, 1), halfW = 1, halfH = 1, cssW = 1, cssH = 1, ratio = 1, quality = 1;

  const fit = () => {
    const k = Math.min(ratio, 1.6, Math.sqrt(MAX_PIXELS / (cssW * cssH))) * quality;
    canvas.width = Math.max(1, Math.round(cssW * k));
    canvas.height = Math.max(1, Math.round(cssH * k));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const last = new Float64Array(4);
  const ribbons = (ms: number) => {
    for (let i = 0; i < TRAIL; i++) {
      const age = i / (TRAIL - 1);
      pose(ms - age * TRAIL_MS, path, past);
      const { p, r } = past;
      const w = 0.03 + age * 0.26, a = 0.55 * past.g * past.g * (1 - age) ** 1.4;
      for (let tip = 0; tip < 2; tip++) {
        const sx = tip ? -TIP[0] : TIP[0];
        const x = p[0] + r[0] * sx + r[3] * TIP[1] + r[6] * TIP[2];
        const y = p[1] + r[1] * sx + r[4] * TIP[1] + r[7] * TIP[2];
        const z = p[2] + r[2] * sx + r[5] * TIP[1] + r[8] * TIP[2];
        const dx = i ? last[tip * 2] - x : r[3], dy = i ? last[tip * 2 + 1] - y : r[4], l = Math.hypot(dx, dy) || 1;
        let o = (tip * TRAIL + i) * 12;
        for (let e = -1; e < 2; e += 2) {
          trail[o++] = x - (dy / l) * w * e;
          trail[o++] = y + (dx / l) * w * e;
          trail[o++] = z;
          trail[o++] = e;
          trail[o++] = a;
          trail[o++] = 0;
        }
        last[tip * 2] = x;
        last[tip * 2 + 1] = y;
      }
    }
  };

  const draw = (ms: number) => {
    pose(ms, path, now);
    ribbons(ms);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const up = 0.05 + 0.2 * now.g, away = Math.max(0, now.s - 0.7) / 0.3;
    for (const pass of [jet, air]) {
      gl.useProgram(pass.p);
      gl.uniform4f(pass.view, halfW, halfH, halfH * 3.4, 1 + 0.08 * away * away);
      gl.uniform3fv(pass.pos, now.p);
      gl.uniformMatrix3fv(pass.rot, false, now.r);
      gl.uniform4f(pass.fx, Math.min(1, Math.max(0, now.g - 0.45) * 2.4), now.burn, ms / 1000, 0);
      gl.uniform2f(pass.el, up - 0.3 * now.roll, up + 0.3 * now.roll);
    }
    gl.useProgram(jet.p);
    gl.bindVertexArray(jetVao);
    gl.enable(gl.CULL_FACE);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.CULL_FACE);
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
      if (quality < 0.45) return;
      quality *= 0.72;
      fit();
    },
    warm() {
      const pixel = new Uint8Array(4);
      const cost = () => {
        const t = performance.now();
        draw(FLIGHT * 0.45);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); // waits for the GPU
        return performance.now() - t;
      };
      cost(); // the first draw also pays for driver set-up
      let t = cost();
      while (t > SMOOTH && quality > 0.5) {
        quality = Math.max(0.5, quality * Math.max(0.6, Math.sqrt(SMOOTH / t)));
        fit();
        t = cost();
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      return t < TOO_SLOW;
    },
    free() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/** Plays the flight once on a warmed engine. `onStart` receives the wall-clock time of the first frame. */
export function fly(engine: Engine, onStart: (epoch: number) => void) {
  const raf: (f: (t: number) => void) => unknown = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f) => setTimeout(() => f(performance.now()), 16);
  let start = 0, last = 0, slow = 0, stopped = false;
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
    if (t - start < FLIGHT + 60) raf(frame);
  };
  raf(frame);
  return () => {
    stopped = true;
  };
}
