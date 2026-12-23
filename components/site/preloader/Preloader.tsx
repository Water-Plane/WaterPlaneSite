'use client';

import { useEffect, useRef, useState } from 'react';
import './preloader.css';
import { drawJet, locate, WINGTIPS, type Pose } from './tejas';

const FLIGHT = 1850; // ms until the jet has left through the top
const LIFT = 1150; // when the overlay starts to clear
const TOTAL = 2250;
const TRAIL = 520; // ms of vapour kept behind each wingtip

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Where the jet is at `ms`: quick in, steady through the middle, away through the top. */
function poseAt(ms: number, w: number, h: number): Pose {
  const t = ms / FLIGHT;
  const c = t - 0.46;
  const travel = 0.47 + 0.5 * c + 2.3 * c * c * c + Math.max(0, c) ** 3 * 1.6;
  const settle = smooth(clamp(t / 0.8));
  const scale = Math.min((h * 0.66) / 13.2, (w * 0.66) / 8.2, 60) * mix(1.14, 0.94, clamp(t));
  const reach = scale * 9;
  return {
    x: w / 2 + Math.sin((1 - settle) * 1.5) * -Math.min(w * 0.09, 110),
    y: mix(h + reach, -reach, travel),
    scale,
    bank: mix(0.44, -0.04, settle),
    yaw: mix(0.2, 0, settle),
    elevation: mix(0.82, 1.2, smooth(clamp(t))),
  };
}

function drawTrails(ctx: CanvasRenderingContext2D, ms: number, w: number, h: number) {
  const steps = 26;
  ctx.lineCap = 'butt'; // round caps would bead where the segments overlap
  const now = poseAt(ms, w, h);
  for (const tip of WINGTIPS) {
    let [px, py] = locate(tip, now);
    for (let i = 1; i <= steps; i++) {
      const age = i / steps;
      const [x, y] = locate(tip, poseAt(ms - age * TRAIL, w, h));
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.strokeStyle = `rgba(15,13,14,${0.34 * (1 - age) ** 1.4})`;
      ctx.lineWidth = 1 + age * now.scale * 0.09;
      ctx.stroke();
      px = x;
      py = y;
    }
  }
}

/** Once per session, a Tejas climbs through the screen and the page clears in its wake. */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const ctx = canvas.current?.getContext('2d');
    if (!html.hasAttribute('data-intro') || !root.current || !canvas.current || !ctx) {
      html.removeAttribute('data-intro');
      setDone(true);
      return;
    }
    clearTimeout((window as { __intro?: number }).__intro);

    const el = root.current;
    const cv = canvas.current;
    let raf = 0, w = 0, h = 0, start = 0, skipTimer = 0;

    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const finish = () => {
      html.removeAttribute('data-intro');
      setDone(true);
    };
    const skip = () => {
      if (skipTimer) return;
      html.setAttribute('data-intro', 'skip');
      skipTimer = window.setTimeout(finish, 250);
    };
    const frame = (now: number) => {
      start ||= now;
      const ms = now - start;
      if (ms >= TOTAL) return finish();
      ctx.clearRect(0, 0, w, h);
      if (ms < FLIGHT + TRAIL) {
        drawTrails(ctx, ms, w, h);
        drawJet(ctx, poseAt(ms, w, h));
      }
      if (ms > LIFT) {
        if (html.getAttribute('data-intro') === 'in') html.setAttribute('data-intro', 'out');
        el.style.setProperty('--wipe', smooth(clamp((ms - LIFT) / (TOTAL - LIFT))).toFixed(4));
      }
      raf = requestAnimationFrame(frame);
    };

    size();
    raf = requestAnimationFrame(frame);
    // Background tabs pause animation frames; never leave the page covered
    const guard = window.setTimeout(finish, TOTAL + 1500);
    window.addEventListener('resize', size);
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(guard);
      clearTimeout(skipTimer);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={root} className="intro" aria-hidden>
      <div className="intro-haze" />
      <div className="intro-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/wordmark.svg" alt="" width={136} height={35} />
      </div>
      <canvas ref={canvas} />
    </div>
  );
}
