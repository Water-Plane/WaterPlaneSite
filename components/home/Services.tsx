import Link from 'next/link';
import ServiceArt from '@/components/art/ServiceArt';
import { BlurView } from '@/components/motion/Blur';
import SectionHead from '@/components/site/SectionHead';
import ServiceLinks from '@/components/site/ServiceLinks';
import { SERVICES } from '@/lib/content';
import { LANDING } from '@/lib/landing';

export default function Services() {
  return (
    <section>
      <SectionHead title="Our services." link={{ href: '/services', label: 'All services' }} />
      <div className="cells sm:grid-cols-2">
        {SERVICES.map((s) => (
          <Link key={s.id} href={`/services#${s.id}`} className="cell flip flex flex-col">
            <ServiceArt id={s.id} className="band h-[240px] lg:h-[320px] xl:h-[380px]" />
            <BlurView className="px-5 py-7 sm:px-8 md:px-10 md:py-9 lg:pl-14 lg:pr-8">
              <h3 className="subtitle">{s.title}</h3>
              <p className="mt-2 max-w-[36ch] text-[17px] leading-[1.5] text-soft">{s.tagline}</p>
            </BlurView>
          </Link>
        ))}
      </div>
      <ServiceLinks pages={LANDING} className="sm:grid-cols-2 xl:grid-cols-4" />
    </section>
  );
}
