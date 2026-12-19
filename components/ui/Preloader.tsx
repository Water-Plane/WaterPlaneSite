'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '@/lib/content';

const KEY = 'wp-loaded';

/** One-time-per-session intro: counter 0→100, then the curtain lifts. */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) {
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const DURATION = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = '';
        sessionStorage.setItem(KEY, '1');
        window.dispatchEvent(new Event('wp:ready'));
      }}
    >
      {show && (
        <motion.div
          key="preloader"
          aria-hidden
          className="fixed inset-0 z-[10000] bg-[#080808] flex flex-col justify-between p-8"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1, ease: EASE }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <div className="flex justify-between text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50">
            <span>WaterPlane</span>
            <span>Digital Growth Agency</span>
          </div>
          <div className="flex items-end justify-between">
            <span
              className="font-heading text-[#f0ede6] leading-none tabular-nums"
              style={{ fontSize: 'clamp(4rem, 12vw, 11rem)' }}
            >
              {String(count).padStart(3, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50 mb-4">Loading</span>
          </div>
          <div className="absolute left-0 bottom-0 h-[2px] bg-[#f0ede6]" style={{ width: `${count}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
