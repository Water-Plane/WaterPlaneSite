'use client';

import { useEffect, useRef } from 'react';

type Style = React.CSSProperties & { '--delay'?: string };

/** Resolves out of blur the first time it enters the viewport. */
export function BlurView({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute('data-in', '');
        io.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`blur-view ${className}`} style={{ '--delay': `${delay}s` } as Style}>
      {children}
    </div>
  );
}

/** Page headline whose words sharpen one after another on load. */
export function BlurWords({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <h1 className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <span className="blur-load inline-block" style={{ '--delay': `${delay + i * 0.09}s` } as Style}>{word}</span>{' '}
        </span>
      ))}
    </h1>
  );
}

/** Block that sharpens on load, for content above the fold. */
export function BlurLoad({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <div className={`blur-load ${className}`} style={{ '--delay': `${delay}s` } as Style}>{children}</div>;
}
