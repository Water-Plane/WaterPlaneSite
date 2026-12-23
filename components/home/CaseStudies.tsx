import SectionHead from '@/components/site/SectionHead';
import WorkCard from '@/components/site/WorkCard';
import { FEATURED_WORK } from '@/lib/data';

export default function CaseStudies() {
  return (
    <section>
      <SectionHead title="Our work." link={{ href: '/work', label: 'All projects' }} />
      <div className="band cells sm:grid-cols-2">
        {FEATURED_WORK.map((p, i) => (
          <div key={p.slug} className={i === 0 ? 'sm:col-span-2' : ''}><WorkCard project={p} wide={i === 0} /></div>
        ))}
      </div>
    </section>
  );
}
