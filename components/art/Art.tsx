'use client';

import { useEffect, useRef } from 'react';

/**
 * Stage for an animated SVG. `data-in` starts the one-time draw when it first
 * appears; `data-live` lets loops run only while it is on screen.
 */
export default function Art({ children, viewBox, className = '', slice = false }: { children: React.ReactNode; viewBox: string; className?: string; slice?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);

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

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'}
      aria-hidden
      fill="none"
      stroke="var(--ink)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`art block ${className}`}
    >
      {children}
    </svg>
  );
}
