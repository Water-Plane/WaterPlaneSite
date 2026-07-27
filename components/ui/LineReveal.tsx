'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface LineRevealProps {
  className?: string;
  delay?: number;
}

export default function LineReveal({ className = '', delay = 0 }: LineRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div ref={ref} className={`overflow-hidden w-full ${className}`} style={{ height: 1 }}>
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: 1, backgroundColor: 'currentColor', originX: 0 }}
      />
    </div>
  );
}
