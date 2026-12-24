import Image from 'next/image';
import Link from 'next/link';

const links = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'Contact', href: '/contact' },
];

const social = [
  { name: 'Instagram', href: 'https://instagram.com/waterplane.in' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/waterplane' },
  { name: 'X', href: 'https://x.com/waterplanein' },
];

const cls = 'decoration-1 underline-offset-[6px] hover:underline';

export default function Footer() {
  return (
    <footer className="frame mb-3 border border-line text-[17px] md:mb-6">
      <div className="band p-5 md:p-10">
        <Image src="/logos/wordmark.svg" alt="WaterPlane" width={1352} height={344} unoptimized className="h-auto w-full" />
      </div>
      <div className="flex flex-col gap-5 px-5 py-7 font-semibold md:flex-row md:items-center md:justify-between md:px-10">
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
