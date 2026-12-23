import Link from 'next/link';
import { BlurView } from '@/components/motion/Blur';
import WorkCard from '@/components/site/WorkCard';
import { FEATURED_WORK } from '@/lib/data';

export default function CaseStudies() {
  return (
    <section className="section pt-0 md:pt-0">
      <div className="wrap">
        <BlurView className="mb-12 flex flex-wrap items-end justify-between gap-4 md:mb-16">
          <h2 className="title">Our work.</h2>
          <Link href="/work" className="more">All projects</Link>
        </BlurView>
        <div className="grid gap-5 md:grid-cols-2">
          {FEATURED_WORK.map((p, i) => (
            <BlurView key={p.slug} delay={i === 2 ? 0.08 : 0} className={i === 0 ? 'md:col-span-2' : ''}>
              <WorkCard project={p} index={i} wide={i === 0} />
            </BlurView>
          ))}
        </div>
      </div>
    </section>
  );
}
