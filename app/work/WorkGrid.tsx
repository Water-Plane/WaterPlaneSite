'use client';

import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import PageHero from '@/components/ui/PageHero';
import ParallaxImage from '@/components/ui/ParallaxImage';

interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  hero_image: string;
  content: string;
}

function WorkCard({ project, index }: { project: CaseStudy; index: number }) {
  return (
    <Reveal delay={(index % 2) * 0.1} y={60} className={index % 2 === 1 ? 'md:mt-32' : ''}>
      <Link href={`/work/${project.slug}`} data-cursor="VIEW" className="group block">
        <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
          {project.hero_image && (
            <ParallaxImage
              src={project.hero_image}
              alt={project.title}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="absolute inset-0"
              imgClassName="grayscale brightness-[0.6] group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-700"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-5 left-5 font-mono text-[11px] text-[#f0ede6]/70">{String(index + 1).padStart(2, '0')}</span>
          <span className="absolute top-5 right-5 text-2xl text-[#f0ede6] opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500">↗</span>
        </div>
        <div className="flex items-baseline justify-between gap-4 pt-5 border-b border-[#f0ede6]/10 pb-5 group-hover:border-[#f0ede6]/50 transition-colors duration-500">
          <h2 className="font-heading text-[#f0ede6] tracking-tight" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.75rem)', lineHeight: 1.1 }}>
            {project.title}
          </h2>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/50 whitespace-nowrap">{project.category}</span>
        </div>
      </Link>
    </Reveal>
  );
}

export default function WorkGrid({ projects }: { projects: CaseStudy[] }) {
  return (
    <>
      <PageHero eyebrow="( Portfolio )" lines={['ALL /', 'WORK.']} count={projects.length} sub="Brands we've built, launched and grown." />
      <section className="px-6 md:px-8 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
