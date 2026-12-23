import type { Metadata } from 'next';
import Cta from '@/components/site/Cta';
import PageIntro from '@/components/site/PageIntro';
import WorkCard from '@/components/site/WorkCard';
import { ALL_WORK } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Projects WaterPlane has delivered for clients.',
};

export default function WorkPage() {
  return (
    <>
      <PageIntro title="Our work." lead="Projects we have delivered for clients." />
      <div className="band cells md:grid-cols-2">
        {ALL_WORK.map((p, i) => (
          <div key={p.slug} className={i === 0 ? 'md:col-span-2' : ''}>
            <WorkCard project={p} wide={i === 0} priority={i === 0} />
          </div>
        ))}
      </div>
      <Cta />
    </>
  );
}
