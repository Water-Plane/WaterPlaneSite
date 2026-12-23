'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BookCall from '@/components/site/BookCall';

const links = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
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
      <header className="fixed inset-x-0 top-0 z-50 bg-paper">
        <div className="frame band flex h-16 items-stretch justify-between">
          <Link href="/" aria-label="WaterPlane home" onClick={close} className="flex items-center pl-5 pr-3 sm:pl-8 md:pl-10 lg:pl-14">
            <Image src="/logos/wordmark.svg" alt="" width={150} height={38} priority unoptimized />
          </Link>

          <nav aria-label="Primary" className="hidden items-stretch text-[16px] font-medium md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname.startsWith(l.href) ? 'page' : undefined}
                className="cell flip flex items-center border-l !border-line px-6 underline-offset-[6px] decoration-1 aria-[current=page]:underline lg:px-9"
              >
                {l.name}
              </Link>
            ))}
            <BookCall className="cell negative flex items-center px-6 decoration-1 underline-offset-[6px] hover:underline lg:px-9" />
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex w-16 flex-col border-l border-line items-center justify-center gap-[7px] md:hidden"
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
                <Link key={l.href} href={l.href} onClick={close} className="band flip title px-5 py-5 font-heading font-semibold sm:px-8">{l.name}</Link>
              ))}
            </nav>
            <BookCall className="negative mt-auto px-5 py-5 text-center text-[18px] font-medium" />
          </div>
        </div>
      )}
    </>
  );
}
