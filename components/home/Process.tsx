'use client';

import { MaskLines, Reveal } from '@/components/ui/Reveal';
import { STEPS } from '@/lib/content';

export default function Process() {
  return (
    <section className="py-28 md:py-40 px-6 md:px-8 bg-[#080808] border-t border-[#f0ede6]/10">
      <div className="mb-16">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-6">How it works</p>
        <MaskLines
          lines={['Four steps.', 'No surprises.']}
          className="font-heading text-[#f0ede6] leading-[1] tracking-tight"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 5rem)' }}
        />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-[#f0ede6]/10">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08} y={24}>
            <div className="h-full py-8 pr-6 lg:border-r border-[#f0ede6]/10 last:border-r-0">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#f0ede6]/30">{s.n}</span>
              <h3 className="font-heading text-[#f0ede6] mt-6 mb-3" style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.25rem)' }}>{s.title}</h3>
              <p className="text-[#f0ede6]/60 text-sm leading-relaxed max-w-[28ch]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
