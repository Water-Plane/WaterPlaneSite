'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageHero from '@/components/ui/PageHero';
import { MaskLines, Reveal } from '@/components/ui/Reveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { CAL_URL, SERVICES } from '@/lib/content';

function ServiceSection({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const numY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%']);
  const numScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.15]);

  return (
    <div ref={ref} className="relative border-t border-[#f0ede6]/10 overflow-hidden">
      <motion.div
        aria-hidden
        style={{ y: numY, scale: numScale }}
        className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 font-heading text-[#f0ede6]/[0.05] pointer-events-none select-none leading-none"
      >
        <span style={{ fontSize: 'clamp(10rem, 28vw, 30rem)', fontWeight: 700 }}>{service.number}</span>
      </motion.div>

      <div className="relative px-6 md:px-8 py-24 md:py-36 grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-24">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#f0ede6]/40 mb-6">{service.number} / 05</p>
          <MaskLines lines={service.title.split(' & ').length > 1 ? [service.title.split(' & ')[0] + ' &', service.title.split(' & ')[1]] : [service.title]} className="font-heading text-[#f0ede6] tracking-tight" style={{ fontSize: 'clamp(2rem, 4.2vw, 4.5rem)', lineHeight: 1.05 }} />
        </div>
        <div>
          <Reveal><p className="text-[#f0ede6]/70 text-lg leading-relaxed mb-10 max-w-md">{service.tagline}</p></Reveal>
          <ul className="mb-10">
            {service.stack.map((item, i) => (
              <Reveal key={item} delay={i * 0.06} y={16}>
                <li className="flex items-center justify-between py-4 border-b border-[#f0ede6]/10 text-[#f0ede6]/70 text-sm">
                  {item}
                  <span className="text-[#f0ede6]/30">+</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <MagneticButton>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" data-cursor="BOOK" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#f0ede6] border-b border-[#f0ede6]/40 pb-1 hover:border-[#f0ede6] transition-colors">
              Discuss this →
            </a>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>
      <PageHero eyebrow="( Services )" lines={['ENGINEERED /', 'SOLUTIONS.']} sub="Scalable infrastructure for the new internet." count={SERVICES.length} />
      {SERVICES.map((s, i) => (
        <ServiceSection key={s.number} service={s} index={i} />
      ))}
    </div>
  );
}
