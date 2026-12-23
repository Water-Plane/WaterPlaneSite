'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BookCall from '@/components/site/BookCall';

const links = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'About', href: '/about' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const wide = window.matchMedia('(min-width: 768px)');
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] transition-colors duration-300 ${open ? 'bg-paper' : 'bg-[#faf8f3]/80 backdrop-blur-xl backdrop-saturate-150'}`}>
        <div className="wrap flex h-16 items-center justify-between">
          <Link href="/" aria-label="WaterPlane home" onClick={close}>
            <Image src="/logos/wordmark.svg" alt="" width={94} height={24} priority unoptimized />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 text-[15px] md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname.startsWith(l.href) ? 'page' : undefined}
                className="text-soft transition-colors hover:text-ink aria-[current=page]:text-ink"
              >
                {l.name}
              </Link>
            ))}
            <BookCall className="btn !px-4 !py-2 !text-[15px]" />
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-3 flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden"
          >
            <span className={`h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? 'translate-y-[4.25px] rotate-45' : ''}`} />
            <span className={`h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? '-translate-y-[4.25px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-5 pb-10 pt-24 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="blur-load font-heading text-[40px] tracking-[-0.02em]"
                style={{ '--delay': `${i * 0.05}s` } as React.CSSProperties}
              >
                {l.name}
              </Link>
            ))}
          </nav>
          <BookCall />
        </div>
      )}
    </>
  );
}
