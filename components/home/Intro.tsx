'use client';

import ScrollWords from '@/components/ui/ScrollWords';
import Marquee from '@/components/ui/Marquee';
import Counter from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import LineReveal from '@/components/ui/LineReveal';

export default function Intro({ caseCount }: { caseCount: number }) {
  const stats = [
    { value: caseCount, suffix: '', label: 'Case studies' },
    { value: 5, suffix: '', label: 'Services' },
    { value: 6, suffix: '', label: 'Team members' },
    { value: 2024, suffix: '', label: 'Founded in' },
  ];

  return (
    <section className="relative bg-[#080808]">
      <div className="border-y border-[#f0ede6]/10 py-6 text-[#f0ede6]/80">
        <Marquee items={['Websites', 'Web apps', 'AI', 'Automation', 'Integrations', 'Consulting']} />
      </div>

      <div className="px-6 md:px-8 py-32 md:py-48">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-10">About us</p>
        <ScrollWords
          className="font-heading text-[#f0ede6] max-w-[22ch] md:max-w-[28ch] leading-[1.08] tracking-[-0.01em]"
          style={{ fontSize: 'clamp(2rem, 5.5vw, 5.5rem)' }}
          text="We are a team of developers and designers. We build the software your business needs and keep it running."
        />
      </div>

      <div className="px-6 md:px-8 pb-28">
        <LineReveal className="text-[#f0ede6]/15" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 pt-12">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="font-heading text-[#f0ede6]" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 1 }}>
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-[#f0ede6]/40">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
