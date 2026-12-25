import Link from 'next/link';
import { BlurLoad, BlurWords } from '@/components/motion/Blur';
import { crumbGraph, type Crumb } from '@/lib/seo';
import JsonLd from './JsonLd';

/** `crumbs` is the trail from the home page; its last entry is the page itself. */
export default function PageIntro({ title, lead, crumbs, children }: { title: string; lead: string; crumbs?: Crumb[]; children?: React.ReactNode }) {
  return (
    <header className="overflow-hidden px-5 pb-10 pt-[6.5rem] sm:px-8 md:px-10 md:pb-14 md:pt-32 lg:px-14 lg:pb-16 lg:pt-36">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-5 text-[15px] text-soft">
          <ol className="flex flex-wrap gap-x-2">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex gap-x-2">
                {i < crumbs.length - 1
                  ? <><Link href={c.href} className="underline decoration-line decoration-1 underline-offset-4 hover:decoration-ink">{c.name}</Link><span aria-hidden>/</span></>
                  : <span aria-current="page">{c.name}</span>}
              </li>
            ))}
          </ol>
          <JsonLd data={crumbGraph(crumbs)} />
        </nav>
      )}
      <BlurWords text={title} className="display max-w-[18ch]" />
      <BlurLoad delay={0.35}><p className="lead mt-4 max-w-[52ch] md:mt-5">{lead}</p></BlurLoad>
      {children && <BlurLoad delay={0.45} className="mt-7">{children}</BlurLoad>}
    </header>
  );
}
