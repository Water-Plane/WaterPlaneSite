'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';

interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  hero_image: string;
  content: string;
}

function WorkCard({ project, index }: { project: CaseStudy; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/work/${project.slug}`}
        data-cursor="VIEW"
        className="group block relative overflow-hidden"
        style={{ aspectRatio: '4/3' }}
      >
        {project.hero_image && (
          <Image
            src={project.hero_image}
            alt={project.title}
            fill
            className="object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-70 group-hover:scale-105 transition-all duration-700"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Category — appears on hover */}
        <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/70 bg-black/50 px-3 py-1">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.h2
            className="font-heading text-[#f0ede6] tracking-tight"
            style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2.5rem)', lineHeight: 1.1 }}
            initial={{ y: 10, opacity: 0.7 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h2>
        </div>
      </Link>
    </motion.div>
  );
}

export default function WorkGrid({ projects }: { projects: CaseStudy[] }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <>
      {/* Hero */}
      <section className="py-40 px-8 border-b" ref={heroRef} style={{ borderColor: 'rgba(240,237,230,0.1)' }}>
        <div className="flex items-end gap-4 mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 10rem)' }}
          >
            ALL /<br />WORK.
          </motion.h1>
          <motion.span
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-[#f0ede6]/30 text-sm mb-2"
          >
            ({String(projects.length).padStart(2, '0')})
          </motion.span>
        </div>
        <div className="text-[#f0ede6]/20">
          <LineReveal delay={0.5} />
        </div>
      </section>

      {/* Grid */}
      <section className="px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
