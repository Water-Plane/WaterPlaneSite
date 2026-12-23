import Link from 'next/link';
import ServiceArt from '@/components/art/ServiceArt';
import { BlurView } from '@/components/motion/Blur';
import { SERVICES } from '@/lib/content';

export default function Services() {
  return (
    <section className="section !pt-0">
      <div className="wrap">
        <BlurView className="mb-12 flex flex-wrap items-end justify-between gap-4 md:mb-16">
          <h2 className="title">Our services.</h2>
          <Link href="/services" className="more">All services</Link>
        </BlurView>

        <div className="grid gap-5 md:grid-cols-6">
          {SERVICES.map((s, i) => (
            <BlurView key={s.id} delay={(i < 2 ? i : i - 2) * 0.08} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
              <Link href={`/services#${s.id}`} className="card group flex h-full flex-col">
                <ServiceArt id={s.id} className={i < 2 ? 'h-[260px] md:h-[340px]' : 'h-[260px]'} />
                <div className="p-7">
                  <h3 className={i < 2 ? 'subtitle' : 'text-[25px] leading-[1.15] tracking-[-0.012em]'}>{s.title}</h3>
                  <p className="mt-2 max-w-[36ch] text-[17px] leading-[1.5] text-soft">{s.tagline}</p>
                </div>
              </Link>
            </BlurView>
          ))}
        </div>
      </div>
    </section>
  );
}
