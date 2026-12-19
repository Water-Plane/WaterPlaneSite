'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';
import { CAL_URL } from '@/lib/content';

/** Sticky "iris" reveal: a cream disc expands from the centre to flood the screen while the CTA zooms in. */
export default function CtaZoom() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const clip = useTransform(scrollYProgress, [0, 0.55], ['circle(4% at 50% 50%)', 'circle(80% at 50% 50%)']);
  const textScale = useTransform(scrollYProgress, [0.25, 0.8], [0.6, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section ref={ref} className="relative h-[220vh] bg-[#080808]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        <motion.span style={{ opacity: hintOpacity }} className="absolute text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40">
          Keep scrolling
        </motion.span>

        <motion.div className="absolute inset-0 bg-[#f0ede6]" style={{ clipPath: clip }} />

        <motion.div style={{ scale: textScale, opacity: textOpacity }} className="relative z-10 text-center px-6 text-[#080808]">
          <p className="text-[10px] uppercase tracking-[0.3em] mb-8 opacity-60">Have a project in mind?</p>
          <h2 className="font-heading leading-[0.92] tracking-[-0.02em] mb-12" style={{ fontSize: 'clamp(2.5rem, 7.5vw, 8rem)' }}>
            LET&apos;S BUILD<br />SOMETHING<br />GREAT.
          </h2>
          <MagneticButton>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#080808] text-[#f0ede6] text-sm uppercase tracking-[0.2em] hover:bg-black transition-colors"
            >
              Schedule a Call →
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
