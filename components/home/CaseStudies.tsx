'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { EASE } from '@/lib/content';

interface Project {
  slug: string;
  title: string;
  category: string;
  hero_image: string;
}

export default function CaseStudies({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0); // horizontal distance to travel
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDist(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
      setVh(window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [projects.length]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const current = useTransform(scrollYProgress, (v) => Math.min(projects.length, Math.floor(v * projects.length) + 1));
  const [idx, setIdx] = useState(1);
  useEffect(() => current.on('change', setIdx), [current]);

  if (!projects.length) return null;

  return (
    <section ref={sectionRef} className="relative bg-[#080808]" style={{ height: dist + vh }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="absolute top-24 md:top-28 left-6 md:left-8 right-6 md:right-8 flex items-end justify-between z-10">
          <h2 className="font-heading text-[#f0ede6] tracking-tight" style={{ fontSize: 'clamp(2.25rem, 5vw, 5rem)', lineHeight: 0.95 }}>
            SELECTED /<br />WORK
          </h2>
          <Link href="/work" data-cursor="ALL" className="nav-link text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/70 hover:text-[#f0ede6] transition-colors mb-1">
            View all →
          </Link>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex gap-6 md:gap-10 px-6 md:px-8 pt-24 w-max will-change-transform">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              data-cursor="VIEW"
              className="group relative flex-shrink-0 overflow-hidden"
              style={{ width: 'min(78vw, 62vh * 1.6, 900px)', aspectRatio: '16/10' }}
            >
              <Image
                src={p.hero_image}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 80vw, 900px"
                className="object-cover grayscale brightness-[0.55] group-hover:grayscale-0 group-hover:brightness-90 scale-110 group-hover:scale-100 transition-all duration-[900ms] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute top-5 left-5 right-5 flex justify-between text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/70">
                <span className="font-mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">{p.category}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between">
                <h3 className="font-heading text-[#f0ede6] leading-tight" style={{ fontSize: 'clamp(1.5rem, 3.2vw, 3.25rem)' }}>{p.title}</h3>
                <span className="text-[#f0ede6] text-2xl translate-x-[-8px] opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">↗</span>
              </div>
              <motion.div
                aria-hidden
                className="absolute bottom-0 left-0 h-px w-full bg-[#f0ede6] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"
                transition={{ ease: EASE }}
              />
            </Link>
          ))}
        </motion.div>

        <div className="absolute bottom-8 left-6 md:left-8 right-6 md:right-8 flex items-center gap-6 z-10">
          <span className="font-mono text-[11px] text-[#f0ede6]/60 tabular-nums">
            {String(idx).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <div className="flex-1 h-px bg-[#f0ede6]/10 relative">
            <motion.div className="absolute inset-y-0 left-0 right-0 bg-[#f0ede6] origin-left" style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}
