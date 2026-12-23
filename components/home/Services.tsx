import Link from 'next/link';
import ServiceArt from '@/components/art/ServiceArt';
import { BlurView } from '@/components/motion/Blur';
import SectionHead from '@/components/site/SectionHead';
import { SERVICES } from '@/lib/content';

export default function Services() {
  return (
    <section>
      <SectionHead title="Our services." link={{ href: '/services', label: 'All services' }} />
      <div className="band cells md:grid-cols-6">
        {SERVICES.map((s, i) => (
          <Link key={s.id} href={`/services#${s.id}`} className={`cell flip flex flex-col ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <ServiceArt id={s.id} className={`band ${i < 2 ? 'h-[280px] md:h-[400px]' : 'h-[280px]'}`} />
            <BlurView className="px-5 py-8 md:px-8">
              <h3 className="subtitle">{s.title}</h3>
              <p className="mt-3 max-w-[36ch] text-[18px] leading-[1.45] text-soft">{s.tagline}</p>
            </BlurView>
          </Link>
        ))}
      </div>
    </section>
  );
}
