'use client';

import { useEffect, useRef, useState } from 'react';
import './preloader.css';
import { LIFT, REVEAL } from './flight';

const PATIENCE = 1300; // ms to wait for the jet before showing the page without it
const SWEEP = 'cubic-bezier(0.55, 0.06, 0.3, 1)';

/**
 * Once per session a Tejas rolls through the screen and climbs away, and the page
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

    let worker: Worker | null = null;
    let canvas: HTMLCanvasElement;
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

    // The canvas is created here, not in JSX: control of it can only be handed over once
    const mount = () => {
      canvas?.remove();
      canvas = document.createElement('canvas');
      el.append(canvas);
    };
    const box = () => ({ w: el.clientWidth, h: el.clientHeight, dpr: window.devicePixelRatio || 1 });

    const onMainThread = async () => {
      worker?.terminate();
      worker = null;
      try {
        const { createEngine, fly } = await import('./engine');
        if (ended || revealed) return;
        mount();
        const engine = createEngine(canvas);
        if (!engine) return reveal(0);
        resize = () => { const b = box(); engine.size(b.w, b.h, b.dpr); };
        resize();
        const halt = fly(engine, started);
        stop = () => { halt(); engine.free(); };
      } catch {
        reveal(0);
      }
    };

    try {
      mount();
      const surface = canvas!.transferControlToOffscreen();
      worker = new Worker(new URL('./worker.ts', import.meta.url));
      worker.onmessage = ({ data }) => (data ? started(data) : onMainThread());
      worker.onerror = onMainThread;
      worker.postMessage({ canvas: surface, ...box() }, [surface]);
      resize = () => worker?.postMessage(box());
    } catch {
      onMainThread();
    }
    later(() => {
      if (revealed) return;
      stop();
      worker?.terminate();
      reveal(0);
    }, PATIENCE);

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      ended = true;
      stop();
      worker?.terminate();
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
