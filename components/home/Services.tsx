'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { MaskLines, Reveal } from '@/components/ui/Reveal';
import { EASE, SERVICES } from '@/lib/content';

export default function Services() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="py-28 md:py-40 px-6 md:px-8 bg-[#080808]">
      <div className="flex items-end justify-between mb-16 gap-6">
        <MaskLines
          lines={['WHAT WE', 'BUILD.']}
          className="font-heading text-[#f0ede6] leading-[0.95] tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 5.5vw, 6rem)' }}
        />
        <p className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-3">Services / 05</p>
      </div>

      <div className="border-t border-[#f0ede6]/10" onMouseLeave={() => setActive(null)}>
        {SERVICES.map((s, i) => {
          const open = active === i;
          return (
            <Reveal key={s.number} delay={i * 0.06} y={20}>
              <div className="border-b border-[#f0ede6]/10">
                <Link
                  href="/services"
                  data-cursor="OPEN"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-5 md:gap-10 py-7 md:py-9"
                >
                  <span className="text-[11px] font-mono tracking-[0.2em] text-[#f0ede6]/30 w-8 flex-shrink-0">{s.number}</span>
                  <motion.span
                    className="flex-1 font-heading tracking-tight"
                    style={{ fontSize: 'clamp(1.5rem, 3.6vw, 3.5rem)', lineHeight: 1.1 }}
                    animate={{ x: open ? 16 : 0, opacity: active === null || open ? 1 : 0.35 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {s.title}
                  </motion.span>
                  <motion.span
                    className="text-2xl text-[#f0ede6]"
                    animate={{ rotate: open ? -45 : 0, opacity: open ? 1 : 0.3 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    →
                  </motion.span>
                </Link>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-[3.25rem] md:pl-[5.5rem] grid md:grid-cols-2 gap-6">
                        <p className="text-[#f0ede6]/60 max-w-sm leading-relaxed">{s.tagline}</p>
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                          {s.stack.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-[#f0ede6]/50 text-sm">
                              <span className="w-1 h-1 rounded-full bg-[#f0ede6]/40" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
