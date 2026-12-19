'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MaskLines } from '@/components/ui/Reveal';

export default function CaseHero({ project }: { project: { title: string; category: string; author: string; date: string; hero_image: string } }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden flex flex-col justify-end pb-16 px-6 md:px-8">
      <motion.div className="absolute inset-0 z-0" style={{ scale: imgScale, y: imgY }}>
        <Image src={project.hero_image} alt={project.title} fill priority sizes="100vw" className="object-cover" style={{ opacity: 0.45 }} />
      </motion.div>
      <div className="absolute inset-0 z-[1]" style={{ background: 'linear-gradient(to top, #080808 12%, transparent 70%)' }} />

      <motion.div className="relative z-10" style={{ y: textY, opacity }}>
        <span className="block mb-4 text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/60">{project.category}</span>
        <MaskLines as="h1" lines={[project.title.toUpperCase()]} delay={0.2} className="font-heading leading-[0.9] tracking-[-0.02em] mb-10" style={{ fontSize: 'clamp(2.75rem, 8vw, 9rem)' }} />
        <div className="flex gap-12 text-sm">
          <div>
            <span className="block text-[#f0ede6]/40 mb-1 text-[10px] uppercase tracking-[0.2em]">Author</span>
            <span className="text-[#f0ede6]/80">{project.author}</span>
          </div>
          <div>
            <span className="block text-[#f0ede6]/40 mb-1 text-[10px] uppercase tracking-[0.2em]">Date</span>
            <span className="text-[#f0ede6]/80">{project.date}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
