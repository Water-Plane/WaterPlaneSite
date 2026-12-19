'use client';

import { useEffect, useRef } from 'react';
import { motion, useAnimation, useScroll, useTransform } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { CAL_URL, EASE } from '@/lib/content';

const HEADLINE = ['DIGITAL', 'GROWTH FOR', 'THE NEW', 'INTERNET'];

const maskVariants = {
  hidden: { y: '110%' },
  visible: (i: number) => ({ y: '0%', transition: { duration: 1.1, delay: 0.1 + i * 0.12, ease: EASE } }),
};

export default function Hero() {
  const controls = useAnimation();
  const ref = useRef<HTMLElement>(null);

  // Wait for the preloader curtain on first visit
  useEffect(() => {
    if (sessionStorage.getItem('wp-loaded')) {
      controls.start('visible');
      return;
    }
    const go = () => controls.start('visible');
    window.addEventListener('wp:ready', go, { once: true });
    return () => window.removeEventListener('wp:ready', go);
  }, [controls]);

  // Scroll-linked zoom: headline pushes toward the viewer and dissolves
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 2.2]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden flex flex-col" style={{ backgroundColor: '#080808' }}>
      {/* Ambient glow that expands on scroll */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[55%] w-[70vw] h-[70vw] max-w-[1100px] max-h-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          scale: glowScale,
          opacity: glowOpacity,
          background: 'radial-gradient(circle, rgba(240,237,230,0.09) 0%, rgba(240,237,230,0.03) 35%, transparent 65%)',
        }}
      />
      {/* Vertical guide lines */}
      <div aria-hidden className="absolute inset-0 px-6 md:px-8 pointer-events-none grid grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="border-l border-[#f0ede6]/[0.05] origin-top"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, delay: 0.2 + i * 0.1, ease: EASE }}
            style={i === 3 ? { borderRight: '1px solid rgba(240,237,230,0.05)' } : undefined}
          />
        ))}
      </div>

      {/* Meta row */}
      <div className="relative z-10 px-6 md:px-8 pt-32 md:pt-36 flex justify-between items-start">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50">Digital Growth Agency</span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50">Lucknow, IN — Est. 2024</span>
      </div>
      <div className="relative z-10 px-6 md:px-8 mt-4 text-[#f0ede6]/20">
        <LineReveal delay={0.5} />
      </div>

      {/* Main */}
      <motion.div
        style={{ scale: textScale, y: textY, opacity: textOpacity }}
        className="relative z-10 flex-1 px-6 md:px-8 pt-12 pb-20 flex flex-col md:flex-row items-end justify-between gap-12 md:gap-16 origin-bottom-left"
      >
        <h1 className="flex-1 font-heading text-[#f0ede6] leading-[0.9] tracking-[-0.02em]" style={{ fontSize: 'clamp(3.5rem, 10vw, 12rem)' }}>
          {HEADLINE.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span className="block" custom={i} variants={maskVariants} initial="hidden" animate={controls}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="md:w-[32%] flex flex-col gap-8 pb-2"
          initial={{ opacity: 0, y: 24 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0, transition: { delay: 0.9, duration: 0.9, ease: EASE } } }}
        >
          <p className="text-[#f0ede6]/60 text-base leading-relaxed max-w-xs">
            Strategy, high-fidelity content, and AI-driven growth for ambitious brands.
          </p>
          <MagneticButton>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#f0ede6] text-[#080808] text-sm uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors"
            >
              Schedule a Call →
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom strip */}
      <div className="relative z-10 px-6 md:px-8 pb-8 flex justify-between items-end">
        <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/40">
          <motion.span
            aria-hidden
            className="block w-px h-8 bg-[#f0ede6]/50 origin-top"
            animate={{ scaleY: [0, 1, 1], opacity: [1, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          Scroll
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/40">waterplane.in</span>
      </div>
    </section>
  );
}
