import Link from 'next/link';

const links = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'About', href: '/about' },
];

const social = [
  { name: 'Instagram', href: 'https://instagram.com/waterplane.in' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/waterplane' },
  { name: 'X', href: 'https://x.com/waterplanein' },
];

const cls = 'inline-block py-1 transition-colors hover:text-paper';

export default function Footer() {
  return (
    <footer className="bg-ink text-[15px] text-[#b5b1a4]">
      <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} WaterPlane. Lucknow, India.</p>
        <div className="flex flex-wrap gap-x-10 gap-y-3">
          <nav aria-label="Footer" className="flex gap-6">
            {links.map((l) => <Link key={l.href} href={l.href} className={cls}>{l.name}</Link>)}
          </nav>
          <nav aria-label="Social" className="flex gap-6">
            {social.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>{l.name}</a>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
