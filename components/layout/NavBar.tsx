'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';
import { CAL_URL, EASE } from '@/lib/content';

const links = [
  { name: 'Work',     href: '/work'     },
  { name: 'Services', href: '/services' },
  { name: 'About',    href: '/about'    },
  { name: 'Blogs',    href: '/blogs'    },
];

export default function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      // hide on scroll down, reveal on scroll up
      if (y > 400 && y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          transform: hidden && !open ? 'translateY(-100%)' : 'translateY(0)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          backgroundColor: scrolled ? 'rgba(8,8,8,0.7)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(240,237,230,0.06)' : '1px solid transparent',
        }}
      >
        <div className="px-6 md:px-8 py-5 flex items-center justify-between">
          <Link href="/" data-cursor="HOME" aria-label="WaterPlane Home" className="relative z-[70]">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 8L10 24L16 12L22 24L28 8" stroke="#f0ede6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link text-[11px] uppercase tracking-[0.2em] transition-colors ${active ? 'text-[#f0ede6]' : 'text-[#f0ede6]/60 hover:text-[#f0ede6]'}`}
                >
                  {link.name}
                </Link>
              );
            })}
            <MagneticButton>
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="BOOK"
                className="text-[11px] uppercase tracking-[0.2em] px-5 py-2 rounded-full border border-[#f0ede6]/40 text-[#f0ede6] hover:bg-[#f0ede6] hover:text-[#080808] transition-colors"
              >
                Let&apos;s Talk →
              </a>
            </MagneticButton>
          </nav>

          <button
            className="md:hidden relative z-[70] w-10 h-10 flex flex-col items-end justify-center gap-[7px]"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className="block h-px bg-[#f0ede6] transition-all duration-300" style={{ width: 28, transform: open ? 'translateY(4px) rotate(45deg)' : 'none' }} />
            <span className="block h-px bg-[#f0ede6] transition-all duration-300" style={{ width: open ? 28 : 18, transform: open ? 'translateY(-4px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            data-lenis-prevent
            className="fixed inset-0 z-[65] bg-[#080808] flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {links.map((l, i) => (
                <div key={l.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.07, ease: EASE }}
                  >
                    <Link href={l.href} className="font-heading text-[#f0ede6] flex items-baseline gap-4" style={{ fontSize: 'clamp(2.75rem, 13vw, 5rem)', lineHeight: 1.1 }}>
                      <span className="text-[11px] font-mono text-[#f0ede6]/30">0{i + 1}</span>
                      {l.name}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center px-8 py-4 bg-[#f0ede6] text-[#080808] text-sm uppercase tracking-[0.2em] font-medium">
              Schedule a Call →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
