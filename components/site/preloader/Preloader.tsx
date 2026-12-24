'use client';

import { useEffect, useRef, useState } from 'react';
import './preloader.css';
import { LIFT, REVEAL } from './flight';

const PATIENCE = 1900; // ms the jet has to get ready, before the page shows without it
const GRACE = 700; // and at least this long once the page itself is running
const SWEEP = 'cubic-bezier(0.55, 0.06, 0.3, 1)';

type Jet = { canvas: HTMLCanvasElement; worker: Worker; since: number; early?: number };
const size = () => ({ w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio || 1 });

/** Hands a canvas to a worker, which compiles and warms up at once, away from the page. */
function prepare(): Jet | null {
  try {
    const canvas = document.createElement('canvas');
    const surface = canvas.transferControlToOffscreen();
    const worker = new Worker(new URL('./worker.ts', import.meta.url));
    const jet: Jet = { canvas, worker, since: performance.now() };
    worker.onmessage = ({ data }) => (jet.early = data);
    worker.onerror = () => (jet.early = 0);
    worker.postMessage({ canvas: surface, ...size() }, [surface]);
    return jet;
  } catch {
    return null;
  }
}
// Started as the bundle loads, so the jet gets ready while React is still hydrating
let waiting = typeof window !== 'undefined' && document.documentElement.getAttribute('data-intro') === 'in' ? prepare() : null;

/**
 * Once per session a Tejas climbs up through the screen, rolls and burns away, and the page
 * arrives in its wake. The jet is drawn by WebGL in a worker and the reveal is a
 * compositor animation, so neither waits for the page to finish hydrating.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const html = document.documentElement;
    const el = root.current, paper = sheet.current;
    if (!html.hasAttribute('data-intro') || !el || !paper) {
      html.removeAttribute('data-intro');
      setDone(true);
      return;
    }
    clearTimeout((window as { __intro?: number }).__intro);

    const jet = waiting || prepare();
    waiting = null;
    let canvas = jet?.canvas;
    let stop = () => {};
    let resize = () => {};
    let revealed = false, ended = false;
    const timers: number[] = [];
    const later = (f: () => void, ms: number) => timers.push(window.setTimeout(f, ms));
    const running: Animation[] = [];

    const finish = () => {
      if (ended) return;
      ended = true;
      html.removeAttribute('data-intro');
      setDone(true);
    };
    const skip = () => {
      html.setAttribute('data-intro', 'skip');
      later(finish, 220);
    };

    /** Lift the paper `wait` ms from now; a negative wait joins the motion part-way. */
    const reveal = (wait: number) => {
      if (revealed || ended) return;
      revealed = true;
      const timing = (duration: number, easing: string): KeyframeAnimationOptions => ({ duration, easing, delay: wait, fill: 'both' });
      const lift = paper.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,-100%,0)' }], timing(LIFT, SWEEP));
      running.push(lift);
      const main = document.querySelector('main');
      if (main) running.push(main.animate([{ transform: 'translate3d(0,72px,0)' }, { transform: 'none' }], timing(LIFT, 'cubic-bezier(0.16, 1, 0.3, 1)')));
      later(() => html.getAttribute('data-intro') === 'in' && html.setAttribute('data-intro', 'out'), Math.max(0, wait + 120));
      later(finish, Math.max(0, wait + LIFT + 20));
    };
    const started = (epoch: number) => reveal(epoch < 0 ? 0 : REVEAL - (performance.timeOrigin + performance.now() - epoch));

    const onMainThread = async () => {
      jet?.worker.terminate();
      try {
        const { createEngine, fly } = await import('./engine');
        if (ended || revealed) return;
        canvas?.remove(); // control of a canvas can only be handed over once, so this needs a new one
        canvas = document.createElement('canvas');
        el.append(canvas);
        const engine = createEngine(canvas);
        if (!engine) return reveal(0);
        resize = () => { const b = size(); engine.size(b.w, b.h, b.dpr); };
        resize();
        if (!engine.warm()) return reveal(0);
        const halt = fly(engine, started);
        stop = () => { halt(); engine.free(); };
      } catch {
        reveal(0);
      }
    };

    if (jet) {
      const reply = (data: number) => (data ? started(data) : onMainThread());
      el.append(jet.canvas);
      if (jet.early !== undefined) reply(jet.early);
      else {
        jet.worker.onmessage = ({ data }) => reply(data);
        jet.worker.onerror = onMainThread;
        resize = () => jet.worker.postMessage(size());
        jet.worker.postMessage({ go: true });
      }
    } else onMainThread();
    later(() => {
      if (revealed) return;
      stop();
      jet?.worker.terminate();
      reveal(0);
    }, Math.max(GRACE, PATIENCE - (jet ? performance.now() - jet.since : 0)));

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      ended = true;
      stop();
      jet?.worker.terminate();
      canvas?.remove();
      timers.forEach(clearTimeout);
      running.forEach((a) => a.cancel());
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={root} className="intro" aria-hidden>
      <div ref={sheet} className="intro-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/wordmark.svg" alt="" width={136} height={35} />
      </div>
    </div>
  );
}
