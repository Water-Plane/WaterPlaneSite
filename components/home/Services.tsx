'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';

const SERVICES = [
  { num: '01', name: 'Custom Web Applications' },
  { num: '02', name: 'AI Solutions & Automation' },
  { num: '03', name: 'Internal Tools & Utilities' },
  { num: '04', name: 'API & Integrations' },
  { num: '05', name: 'Tech Consulting & Audits' },
];

function ServiceRow({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <div
        className="flex items-center gap-8 py-8 border-b cursor-pointer"
        style={{ borderColor: 'rgba(240,237,230,0.1)' }}
      >
        <span
          className="text-[11px] font-mono tracking-[0.2em] text-[#f0ede6]/30 w-8 flex-shrink-0"
        >
          {service.num}
        </span>

        <motion.span
          className="flex-1 font-heading text-[#f0ede6] text-2xl md:text-3xl tracking-tight"
          style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)' }}
          whileHover={{ x: 12 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        >
          {service.name}
        </motion.span>

        <motion.span
          className="text-[#f0ede6]/30 text-xl group-hover:text-[#f0ede6] transition-colors"
          whileHover={{ x: 6 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section className="py-32 px-8" style={{ backgroundColor: '#080808' }}>
      {/* Header */}
      <div ref={headingRef} className="mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={headingInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-4"
        >
          Our Services / 05
        </motion.p>
        <LineReveal />
      </div>

      {/* Service rows */}
      {/* Top border */}
      <div style={{ height: 1, backgroundColor: 'rgba(240,237,230,0.1)' }} />
      {SERVICES.map((s, i) => (
        <ServiceRow key={s.num} service={s} index={i} />
      ))}
    </section>
  );
}
