'use client';

import { useEffect, useId, useRef } from 'react';

/**
 * Stage for an animated SVG. `data-in` starts the one-time draw when it first
 * appears; `data-live` lets loops run only while it is on screen.
 *
 * Shading is engraved, not tinted: --lines, --hatch, --dense, --dots and --light
 * are patterns built from the current --ink and --paper, so scenes invert cleanly.
 */
export default function Art({ children, viewBox, className = '', slice = false }: { children: React.ReactNode; viewBox: string; className?: string; slice?: boolean }) {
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
      strokeWidth="4"
      strokeLinejoin="miter"
      className={`art block ${className}`}
      style={tones as React.CSSProperties}
    >
      <defs stroke="none">
        <pattern id={`${id}lines`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="var(--paper)" /><rect width="8" height="4.5" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--paper)" /><rect width="2.6" height="8" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}dense`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="7" height="7" fill="var(--paper)" /><rect width="4.6" height="7" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}dots`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="var(--paper)" /><circle cx="4.5" cy="4.5" r="2" fill="var(--ink)" />
        </pattern>
        <pattern id={`${id}light`} width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="var(--paper)" /><rect width="10" height="1.6" fill="var(--ink)" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}
