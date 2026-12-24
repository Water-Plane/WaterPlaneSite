'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ContactLink from '@/components/site/ContactLink';

const links = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(close, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <header className={`fixed inset-x-0 top-0 z-50 bg-paper border-b transition-colors duration-300 ${scrolled && !open ? 'border-line' : 'border-transparent'}`}>
        <div className="frame flex h-16 items-stretch justify-between">
          <Link href="/" aria-label="WaterPlane home" onClick={close} className="flex items-center pl-5 pr-3 sm:pl-8 md:pl-10 lg:pl-14">
            <Image src="/logos/wordmark.svg" alt="" width={150} height={38} priority unoptimized />
          </Link>

          <nav aria-label="Primary" className="hidden items-stretch text-[16px] font-medium md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname.startsWith(l.href) ? 'page' : undefined}
                className="flex items-center px-4 hover:underline underline-offset-[6px] decoration-1 aria-[current=page]:underline lg:px-6"
              >
                {l.name}
              </Link>
            ))}
            <ContactLink className="btn my-auto ml-4 mr-10 !min-h-11 !px-5 !py-2 lg:mr-14" />
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex w-16 sm:mr-3 flex-col items-center justify-center gap-[7px] md:hidden"
          >
            <span className={`h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-[4.5px] rotate-45' : ''}`} />
            <span className={`h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper pt-16 md:hidden">
          <div className="frame flex min-h-full flex-col">
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={close} className="title px-5 py-4 font-heading font-semibold sm:px-8">{l.name}</Link>
              ))}
            </nav>
            <ContactLink onClick={close} className="negative mt-auto px-5 py-5 text-center text-[18px] font-medium" />
          </div>
        </div>
      )}
    </>
  );
}
