import Cta from '@/components/site/Cta';
import PageIntro from '@/components/site/PageIntro';
import WorkCard from '@/components/site/WorkCard';
import { ALL_WORK } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Our Work: Websites, Apps and Brands',
  description: 'Case studies from WaterPlane: a safety app prototype, business websites, brand identities, social media and video work for startups, studios and events.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <>
      <PageIntro title="Our work." lead="Projects we have delivered for clients." />
      <div className="cells md:grid-cols-2">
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
