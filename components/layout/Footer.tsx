import MagneticButton from '@/components/ui/MagneticButton';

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

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{ backgroundColor: '#080808', borderColor: 'rgba(240,237,230,0.1)' }}
    >
      {/* Giant WP watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ opacity: 0.03 }}
        aria-hidden
      >
        <span
          className="font-heading text-[#f0ede6]"
          style={{ fontSize: '40vw', lineHeight: 1, fontWeight: 700 }}
        >
          WP
        </span>
      </div>

      {/* Top big CTA */}
      <div className="relative px-8 pt-24 pb-16">
        <h2
          className="font-heading text-[#f0ede6] mb-12"
          style={{ fontSize: '6vw', lineHeight: 1.05, fontWeight: 700 }}
        >
          LET&apos;S BUILD /<br />SOMETHING /<br />GREAT.
        </h2>
        <MagneticButton>
          <a
            href="https://cal.com/waterplane"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="BOOK"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#f0ede6] text-[#f0ede6] text-sm uppercase tracking-[0.2em] hover:bg-[#f0ede6] hover:text-[#080808] transition-colors"
          >
            Schedule a Call →
          </a>
        </MagneticButton>
      </div>

      {/* Thin line */}
      <div className="mx-8" style={{ height: 1, backgroundColor: 'rgba(240,237,230,0.1)' }} />

      {/* Bottom row */}
      <div className="relative px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/40">
            © 2025 WaterPlane
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/30">
            Lucknow, India
          </span>
        </div>

        <nav className="flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/50 hover:text-[#f0ede6] transition-colors"
            >
              {l.name}
            </a>
          ))}
        </nav>

        <nav className="flex items-center gap-6">
          {socialLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/50 hover:text-[#f0ede6] transition-colors"
            >
              {l.name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
