'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageHero from '@/components/ui/PageHero';
import ParallaxImage from '@/components/ui/ParallaxImage';
import ScrollWords from '@/components/ui/ScrollWords';
import { MaskLines, Reveal } from '@/components/ui/Reveal';
import { TEAM } from '@/lib/content';

function JourneyZoom() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Image starts as a small framed window and zooms to fill the screen
  const width = useTransform(scrollYProgress, [0, 0.6], ['34vw', '100vw']);
  const height = useTransform(scrollYProgress, [0, 0.6], ['42vh', '100vh']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.8], [40, 0]);

  return (
    <section ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ width, height }} className="relative overflow-hidden">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src="/journey.jpg" alt="WaterPlane journey" fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-black/45" />
        </motion.div>
        <motion.div style={{ opacity: textOpacity, y: textY }} className="absolute inset-x-0 bottom-0 px-6 md:px-8 pb-16 max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/60 mb-5">Our story</p>
          <p className="font-heading text-[#f0ede6]" style={{ fontSize: 'clamp(1.5rem, 3vw, 3rem)', lineHeight: 1.15 }}>
            We started small in 2024. Today we build websites, apps and AI tools for businesses.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function TeamRow({ member, index }: { member: typeof TEAM[0]; index: number }) {
  return (
    <Reveal delay={0.03} y={20}>
      <div className="group relative flex items-center justify-between py-7 border-b border-[#f0ede6]/10 px-2 transition-colors hover:bg-[#f0ede6]/[0.03]">
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-mono tracking-[0.2em] text-[#f0ede6]/30 w-6">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-heading text-[#f0ede6] tracking-wide uppercase transition-transform duration-500 group-hover:translate-x-3" style={{ fontSize: 'clamp(1.25rem, 3vw, 2.75rem)' }}>
            {member.name}
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#f0ede6]/40 hidden sm:block">{member.role}</span>

        {/* Hover portrait (fine-pointer devices) */}
        <div className="pointer-events-none absolute right-[22%] top-1/2 -translate-y-1/2 w-28 h-36 overflow-hidden opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 hidden lg:block z-10">
          <Image src={member.image} alt="" fill sizes="112px" className="object-cover grayscale" />
        </div>
      </div>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>
      <PageHero eyebrow="About" lines={['About', 'WaterPlane.']} sub="An IT services team in Lucknow, India." />

      <section className="px-6 md:px-8 py-28 md:py-40">
        <ScrollWords
          className="font-heading max-w-[26ch] leading-[1.1]"
          style={{ fontSize: 'clamp(1.75rem, 4.5vw, 4.5rem)' }}
          text="WaterPlane is an IT services company. We help businesses get online, automate their work and build the software they need."
        />
      </section>

      <JourneyZoom />

      <section className="px-6 md:px-8 py-28 md:py-40 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-6">How we work</p>
          <MaskLines lines={['Build first.', 'Grow next.']} className="font-heading tracking-tight leading-[0.95]" style={{ fontSize: 'clamp(2.25rem, 5vw, 5rem)' }} />
          <p className="mt-8 text-[#f0ede6]/60 max-w-sm leading-relaxed">
            Two steps, one team. We build your product, then help it reach customers.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {[
            { label: 'Build', text: 'We design and develop your website, app or internal tool, from first plan to launch.' },
            { label: 'Grow', text: 'After launch we help with content, ads and automation so your product brings in customers.' },
          ].map((t, i) => (
            <Reveal key={t.label} delay={i * 0.12}>
              <div className="p-8 md:p-10 border border-[#f0ede6]/10 bg-[#f0ede6]/[0.02] hover:border-[#f0ede6]/40 transition-colors duration-500">
                <h3 className="font-heading text-xl mb-4 uppercase tracking-wide">{t.label}</h3>
                <p className="text-[#f0ede6]/60 leading-relaxed">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-8 pb-40">
        <div className="flex items-end justify-between mb-12">
          <MaskLines lines={['Our team.']} className="font-heading tracking-tight" style={{ fontSize: 'clamp(2.25rem, 5vw, 5rem)' }} />
          <span className="text-[#f0ede6]/30 text-sm mb-3">({String(TEAM.length).padStart(2, '0')})</span>
        </div>
        <div className="border-t border-[#f0ede6]/10">
          {TEAM.map((m, i) => <TeamRow key={m.name} member={m} index={i} />)}
        </div>
      </section>
    </div>
  );
}
