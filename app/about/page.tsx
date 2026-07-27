'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';

const TEAM = [
  { name: 'Harshit Tiwari',      role: 'Founder & Strategy' },
  { name: 'Vansh Dixit',         role: 'Tech Lead'          },
  { name: 'Praneet Kaur',        role: 'Creative Director'  },
  { name: 'Amrita Chaurasiya',   role: 'Content Strategist' },
  { name: 'Vikhyat Chaudhary',   role: 'Growth Engineer'    },
  { name: 'Ansh Verma',          role: 'Full-Stack Dev'     },
];

const maskVars = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: (i: number) => ({
    clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 0.9, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

function TeamRow({ member, index }: { member: typeof TEAM[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center justify-between py-6 border-b group hover:bg-[#f0ede6]/[0.02] transition-colors px-2"
      style={{ borderColor: 'rgba(240,237,230,0.1)' }}
    >
      <div className="flex items-center gap-6">
        <span className="text-[10px] font-mono tracking-[0.2em] text-[#f0ede6]/30 w-6">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-heading text-[#f0ede6] text-xl md:text-2xl tracking-wide uppercase">
          {member.name}
        </span>
      </div>
      <span className="text-[10px] uppercase tracking-[0.2em] text-[#f0ede6]/40">
        {member.role}
      </span>
    </motion.div>
  );
}

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const dualRef = useRef<HTMLDivElement>(null);
  const dualInView = useInView(dualRef, { once: true });

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>

      {/* Hero */}
      <section className="py-40 px-8" ref={heroRef}>
        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            className="font-heading leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3rem, 8vw, 10rem)' }}
            custom={0}
            variants={maskVars}
            initial="hidden"
            animate={heroInView ? 'visible' : 'hidden'}
          >
            FROM OFFLINE /<br />TO ONLINE.
          </motion.h1>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-[#f0ede6]/60 max-w-lg text-base leading-relaxed"
        >
          We started in a small room. Now we build entire digital ecosystems for ambitious brands.
        </motion.p>
        <div className="mt-12 text-[#f0ede6]/20">
          <LineReveal delay={0.8} />
        </div>
      </section>

      {/* Journey */}
      <section className="py-24 px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <motion.div
              className="w-full h-full"
              whileInView={{ scale: 1 }}
              initial={{ scale: 1.08 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <Image
                src="/journey.jpg"
                alt="WaterPlane Journey"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-6">The Journey</p>
            <p className="text-[#f0ede6]/70 text-base leading-relaxed mb-6">
              WaterPlane was born from a simple observation: Great businesses were failing to translate their offline excellence into online dominance.
            </p>
            <p className="text-[#f0ede6]/70 text-base leading-relaxed">
              We bridge that gap. We don&apos;t just &ldquo;post content&rdquo;&mdash;we engineer digital ecosystems. From technical SEO frameworks to cinematic storytelling, we are the architects of the New Internet.
            </p>
          </div>
        </div>
      </section>

      {/* Dual Track */}
      <section className="py-24 px-8" ref={dualRef}>
        <div
          className="p-16 border"
          style={{ borderColor: 'rgba(240,237,230,0.1)', backgroundColor: 'rgba(240,237,230,0.02)' }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={dualInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading mb-12"
            style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}
          >
            DUAL-TRACK /<br />MODEL
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                label: 'Track A: Brand',
                text: 'Building the narrative. Who you are, what you stand for, and why it matters. Long-term equity and recognition.',
              },
              {
                label: 'Track B: Client',
                text: 'Driving the revenue. Lead generation, conversion optimization, and customer service. Immediate impact and ROI.',
              },
            ].map((track, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={dualInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 border"
                style={{ borderColor: 'rgba(240,237,230,0.1)' }}
              >
                <h3 className="font-heading text-[#f0ede6] text-xl mb-4 uppercase tracking-wide">{track.label}</h3>
                <p className="text-[#f0ede6]/60 leading-relaxed">{track.text}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-[#f0ede6]/30 text-center">
            Goal Alignment governed by RACI Model.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-8">
        <div className="mb-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-4">The Squad.</p>
          <LineReveal />
        </div>

        <div style={{ borderTop: '1px solid rgba(240,237,230,0.1)' }}>
          {TEAM.map((member, i) => (
            <TeamRow key={member.name} member={member} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
