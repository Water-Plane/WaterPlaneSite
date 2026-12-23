'use client';

import { useEffect, useId, useRef } from 'react';
import './art.css';

/**
 * Stage for an animated SVG. `data-in` starts the one-time draw when it first
 * appears; `data-live` lets loops run only while it is on screen.
 *
 * Shading is engraved, not tinted: --lines, --hatch, --dense, --dots and --light
 * are patterns built from the current --ink and --paper, so scenes invert cleanly.
 */
export default function Art({ children, viewBox, className = '', slice = false, strokeWidth = 1.3 }: { children: React.ReactNode; viewBox: string; className?: string; slice?: boolean; strokeWidth?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/:/g, '');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.toggleAttribute('data-live', entry.isIntersecting);
        if (entry.intersectionRatio >= 0.25) el.setAttribute('data-in', '');
      },
      { threshold: [0, 0.25] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const tones = Object.fromEntries(['lines', 'hatch', 'dense', 'dots', 'light'].map((t) => [`--${t}`, `url(#${id}${t})`]));

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'}
      aria-hidden
      fill="none"
      stroke="var(--ink)"
      strokeWidth={strokeWidth}
      strokeLinejoin="miter"
      className={`art block ${className}`}
      style={tones as React.CSSProperties}
    >
      <defs stroke="none">
        <pattern id={`${id}lines`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="var(--paper)" /><rect width="4" height="1" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}hatch`} width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4.5" height="4.5" fill="var(--paper)" /><rect width="0.8" height="4.5" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}dense`} width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="var(--paper)" /><rect width="3" height="1.2" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}dots`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="var(--paper)" /><circle cx="2.5" cy="2.5" r="0.75" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}light`} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="var(--paper)" /><rect width="6" height="0.6" fill="var(--ink)" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}
