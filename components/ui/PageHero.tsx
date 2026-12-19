'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MaskLines } from '@/components/ui/Reveal';
import LineReveal from '@/components/ui/LineReveal';
import { EASE } from '@/lib/content';

/** Shared inner-page hero: masked headline that zooms and fades as you scroll away. */
export default function PageHero({ eyebrow, lines, sub, count }: { eyebrow: string; lines: string[]; sub?: string; count?: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[85vh] px-6 md:px-8 pt-44 pb-20 flex flex-col justify-end overflow-hidden">
      <motion.div style={{ scale, y, opacity }} className="origin-bottom-left">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/50 mb-8"
        >
          {eyebrow}
        </motion.p>
        <div className="flex items-end gap-4">
          <MaskLines
            as="h1"
            lines={lines}
            delay={0.2}
            className="font-heading leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 7.5rem)' }}
          />
          {count !== undefined && (
            <span className="text-[#f0ede6]/30 text-sm mb-3">({String(count).padStart(2, '0')})</span>
          )}
        </div>
        {sub && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9, ease: EASE }}
            className="mt-8 text-[#f0ede6]/60 max-w-md text-base leading-relaxed"
          >
            {sub}
          </motion.p>
        )}
      </motion.div>
      <div className="mt-12 text-[#f0ede6]/20">
        <LineReveal delay={0.8} />
      </div>
    </section>
  );
}
