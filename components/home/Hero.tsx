'use client';

import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';
import MagneticButton from '@/components/ui/MagneticButton';

const HEADLINE = ['DIGITAL', 'GROWTH FOR', 'THE NEW', 'INTERNET'];

const maskVariants = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: (i: number) => ({
    clipPath: 'inset(0% 0 0 0)',
    transition: {
      duration: 0.9,
      delay: 0.4 + i * 0.12,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export default function Hero() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{ backgroundColor: '#080808' }}
    >
      {/* Slowly zooming background layer */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
        style={{ backgroundColor: '#080808' }}
      />

      {/* Thin SVG line that draws on load */}
      <div className="absolute top-[120px] left-0 right-0 px-8">
        <svg width="100%" height="1" overflow="visible">
          <motion.line
            x1="0" y1="0" x2="100%" y2="0"
            stroke="rgba(240,237,230,0.12)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          />
        </svg>
      </div>

      {/* Top meta row */}
      <div className="relative z-10 px-8 pt-36 flex justify-between items-start">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50"
        >
          Digital Growth Agency
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50"
        >
          Lucknow, IN — Est. 2024
        </motion.span>
      </div>

      {/* Line below meta */}
      <div className="relative z-10 px-8 mt-4 text-[#f0ede6]/20">
        <LineReveal delay={0.5} />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 px-8 pt-16 pb-24 flex flex-col md:flex-row items-end justify-between gap-16">
        {/* Headline */}
        <div className="flex-1">
          <h1
            className="font-heading text-[#f0ede6] leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(4rem, 10vw, 12rem)' }}
          >
            {HEADLINE.map((line, i) => (
              <div key={i} style={{ overflow: 'hidden' }}>
                <motion.div
                  custom={i}
                  variants={maskVariants}
                  initial="hidden"
                  animate={controls}
                >
                  {line}
                </motion.div>
              </div>
            ))}
          </h1>
        </div>

        {/* Right column */}
        <div className="md:w-[35%] flex flex-col gap-10 pb-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-[#f0ede6]/60 text-base leading-relaxed max-w-xs"
          >
            Strategy, high-fidelity content, and AI-driven growth for ambitious brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <MagneticButton>
              <a
                href="https://cal.com/waterplane"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="BOOK"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#f0ede6] text-[#080808] text-sm uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors"
              >
                Schedule a Call →
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10 px-8 pb-10 flex justify-between items-end">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/40"
        >
          ↓ Scroll
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/40"
        >
          waterplane.in
        </motion.span>
      </div>
    </section>
  );
}
