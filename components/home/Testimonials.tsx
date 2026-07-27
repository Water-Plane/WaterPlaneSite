'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';

interface Testimonial {
  content: string;
  author: string;
  image?: string;
  projectTitle?: string;
}

function TestimonialRow({ t, index }: { t: Testimonial; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 flex flex-col md:flex-row gap-8 md:gap-16 border-b"
      style={{ borderColor: 'rgba(240,237,230,0.1)' }}
    >
      <p className="flex-1 text-[#f0ede6]/80 text-lg md:text-xl leading-relaxed font-light">
        &ldquo;{t.content}&rdquo;
      </p>
      <div className="md:w-[30%] flex flex-col gap-1 justify-end">
        <span className="font-heading text-[#f0ede6] text-sm uppercase tracking-[0.15em]">
          {t.author}
        </span>
        {t.projectTitle && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#f0ede6]/40">
            {t.projectTitle}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  if (!testimonials.length) return null;

  return (
    <section className="py-32 px-8" style={{ backgroundColor: '#080808' }}>
      {/* Header */}
      <div ref={headerRef} className="mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-4"
        >
          Client / Feedback.
        </motion.p>
        <LineReveal />
      </div>

      {/* Top border */}
      <div style={{ height: 1, backgroundColor: 'rgba(240,237,230,0.1)' }} />

      {testimonials.map((t, i) => (
        <TestimonialRow key={i} t={t} index={i} />
      ))}
    </section>
  );
}
