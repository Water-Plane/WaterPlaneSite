import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/site/PageIntro';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found." lead="This page doesn’t exist or has moved." />
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3 px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-14">
        <Link href="/" className="btn">Go to home page</Link>
        <Link href="/work" className="more">See our work</Link>
      </div>
    </>
  );
}
