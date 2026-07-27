'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import LineReveal from '@/components/ui/LineReveal';

interface Project {
  slug: string;
  title: string;
  category: string;
  hero_image: string;
}

export default function CaseStudies({ projects }: { projects: Project[] }) {
  const targetRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ['1%', '-65%']);

  return (
    <section ref={targetRef} className="relative h-[300vh]" style={{ backgroundColor: '#080808' }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Header */}
        <div ref={headerRef} className="absolute top-10 left-8 z-10">
          <div className="flex items-end gap-4 mb-3">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-[#f0ede6] tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 1 }}
            >
              SELECTED /<br />WORK
            </motion.h2>
            <motion.span
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#f0ede6]/30 text-sm mb-1"
            >
              ({String(projects.length).padStart(2, '0')})
            </motion.span>
          </div>
          <div className="w-48 text-[#f0ede6]/20">
            <LineReveal delay={0.4} />
          </div>
        </div>

        {/* Horizontal scroll cards */}
        <motion.div style={{ x }} className="flex gap-8 px-8 pt-40">
          {projects.map((project, i) => (
            <Link
              key={i}
              href={`/work/${project.slug}`}
              data-cursor="VIEW"
              className="group relative flex-shrink-0 overflow-hidden"
              style={{ width: '60vw', aspectRatio: '16/9' }}
            >
              {/* Top line draw on hover */}
              <div className="absolute top-0 left-0 right-0 h-px z-10 overflow-hidden">
                <motion.div
                  className="h-full bg-[#f0ede6]"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={project.hero_image}
                  alt={project.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 brightness-50 group-hover:brightness-70 transition-all duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlay content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 to-transparent">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/60 mb-2">
                    {project.category}
                  </span>
                </motion.div>
                <h3
                  className="font-heading text-[#f0ede6] leading-tight"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 3rem)' }}
                >
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
