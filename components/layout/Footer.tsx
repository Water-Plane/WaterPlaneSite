'use client';

import Link from 'next/link';
import MagneticButton from '@/components/ui/MagneticButton';
import { Reveal } from '@/components/ui/Reveal';
import { CAL_URL } from '@/lib/content';

const navLinks = [
  { name: 'Work',     href: '/work'     },
  { name: 'Services', href: '/services' },
  { name: 'About',    href: '/about'    },
  { name: 'Blogs',    href: '/blogs'    },
];

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/waterplane.in' },
  { name: 'LinkedIn',  href: 'https://linkedin.com/company/waterplane' },
  { name: 'X',         href: 'https://x.com/waterplanein' },
];

const linkCls = 'nav-link text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/50 hover:text-[#f0ede6] transition-colors';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#f0ede6]/10 bg-[#080808]">
      <div className="px-6 md:px-8 pt-20 pb-12 grid md:grid-cols-[2fr_1fr_1fr] gap-12">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/40 mb-6">Got an idea?</p>
          <MagneticButton>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#f0ede6] text-[#f0ede6] text-sm uppercase tracking-[0.2em] hover:bg-[#f0ede6] hover:text-[#080808] transition-colors"
            >
              Schedule a Call →
            </a>
          </MagneticButton>
        </Reveal>
        <nav aria-label="Footer" className="flex flex-col gap-3 items-start">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/30 mb-3">Sitemap</p>
          {navLinks.map((l) => <Link key={l.href} href={l.href} className={linkCls}>{l.name}</Link>)}
        </nav>
        <nav aria-label="Social" className="flex flex-col gap-3 items-start">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f0ede6]/30 mb-3">Follow</p>
          {socialLinks.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{l.name} ↗</a>
          ))}
        </nav>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden className="select-none pointer-events-none px-4 -mb-[0.12em]">
        <div className="font-heading text-[#f0ede6] text-center leading-[0.8] tracking-[-0.03em] opacity-[0.07]" style={{ fontSize: '19.5vw', fontWeight: 700 }}>
          WATERPLANE
        </div>
      </div>

      <div className="relative px-6 md:px-8 py-6 border-t border-[#f0ede6]/10 flex flex-col sm:flex-row justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/40">
        <span>© {new Date().getFullYear()} WaterPlane</span>
        <span>Lucknow, India</span>
      </div>
    </footer>
  );
}
