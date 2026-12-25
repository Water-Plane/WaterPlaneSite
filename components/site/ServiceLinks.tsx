import Link from 'next/link';
import type { Landing } from '@/lib/landing';

/** Grid of links to service pages, named the way people search for them. */
export default function ServiceLinks({ pages, className }: { pages: Landing[]; className: string }) {
  return (
    <ul className={`cells ${className}`}>
      {pages.map((p) => (
        <li key={p.slug} className="cell">
          <Link href={`/services/${p.slug}`} className="cell flip flex h-full items-center justify-between gap-4 px-5 py-6 text-[17px] font-medium sm:px-8 md:px-10 lg:px-14">
            {p.name}<span aria-hidden>&rarr;</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
