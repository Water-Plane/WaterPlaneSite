'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useVelocity, useSpring } from 'framer-motion';

/** Infinite marquee whose speed/skew reacts to scroll velocity. */
export default function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const skewX = useTransform(smooth, [-2500, 0, 2500], [-8, 0, 8]);
  const track = useRef<HTMLDivElement>(null);
  const row = [...items, ...items];

  return (
    <div className={`overflow-hidden whitespace-nowrap select-none ${className}`} aria-hidden>
      <motion.div style={{ skewX }}>
        <div ref={track} className="inline-flex animate-marquee">
          {[0, 1].map((k) => (
            <div key={k} className="inline-flex items-center">
              {row.map((t, i) => (
                <span key={i} className="inline-flex items-center">
                  <span className="font-heading px-8" style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)', lineHeight: 1.1 }}>{t}</span>
                  <span className="text-[#f0ede6]/30 text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
