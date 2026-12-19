'use client';

import { MaskLines, Reveal } from '@/components/ui/Reveal';

interface Testimonial {
  content: string;
  author: string;
  image?: string;
  projectTitle?: string;
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;

  return (
    <section className="py-28 md:py-40 px-6 md:px-8 bg-[#080808]">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
        <div className="md:sticky md:top-32 self-start">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-6">( Client feedback )</p>
          <MaskLines
            lines={['KIND', 'WORDS.']}
            className="font-heading text-[#f0ede6] leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 6.5rem)' }}
          />
        </div>

        <div className="border-t border-[#f0ede6]/10">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={0.05}>
              <figure className="py-10 md:py-14 border-b border-[#f0ede6]/10 group">
                <blockquote className="text-[#f0ede6]/85 font-light leading-snug transition-colors group-hover:text-[#f0ede6]" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 2rem)' }}>
                  &ldquo;{t.content}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-[#f0ede6]">{t.author}</span>
                  {t.projectTitle && <span className="text-[#f0ede6]/40">— {t.projectTitle}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
