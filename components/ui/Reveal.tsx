'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE } from '@/lib/content';

/** Fade + rise on enter. */
export function Reveal({ children, delay = 0, y = 30, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8% 0px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Headline revealed line by line from a mask. Pass lines explicitly. */
export function MaskLines({ lines, className = '', style, delay = 0, as: Tag = 'h2' }: { lines: string[]; className?: string; style?: React.CSSProperties; delay?: number; as?: 'h1' | 'h2' | 'h3' }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  return (
    <Tag className={className} style={style}>
      <span ref={ref} className="block">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="block"
              initial={{ y: '110%' }}
              animate={inView ? { y: '0%' } : {}}
              transition={{ duration: 1, delay: delay + i * 0.1, ease: EASE }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
