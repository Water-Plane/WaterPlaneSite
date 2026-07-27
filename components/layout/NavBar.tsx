'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import MagneticButton from '@/components/ui/MagneticButton';

const links = [
  { name: 'Work',     href: '/work'     },
  { name: 'Services', href: '/services' },
  { name: 'About',    href: '/about'    },
  { name: 'Blogs',    href: '/blogs'    },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        backgroundColor: scrolled ? 'rgba(8,8,8,0.8)' : 'transparent',
      }}
    >
      <div className="px-8 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" data-cursor="HOME" aria-label="WaterPlane Home">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" fill="none"/>
            <path d="M4 8L10 24L16 12L22 24L28 8" stroke="#f0ede6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>

        {/* Right nav */}
        <nav className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/70 hover:text-[#f0ede6] transition-colors"
            >
              {link.name}
            </Link>
          ))}

          <MagneticButton>
            <a
              href="https://cal.com/waterplane"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="text-[11px] uppercase tracking-[0.2em] px-5 py-2 rounded-full border border-[#f0ede6]/40 text-[#f0ede6] hover:border-[#f0ede6] transition-colors"
            >
              Let's Talk →
            </a>
          </MagneticButton>
        </nav>
      </div>
    </header>
  );
}
