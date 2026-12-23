import type { Metadata } from 'next';
import ServiceArt from '@/components/art/ServiceArt';
import Process from '@/components/home/Process';
import { BlurView } from '@/components/motion/Blur';
import Cta from '@/components/site/Cta';
import PageIntro from '@/components/site/PageIntro';
import { SERVICES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Websites, web apps, AI and automation, internal tools, API integrations and tech consulting from WaterPlane in Lucknow, India.',
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="What we build." lead="Software and AI for growing businesses." />
      <div className="wrap flex flex-col gap-20 pb-28 md:gap-28 md:pb-40">
        {SERVICES.map((s) => (
          <section key={s.id} id={s.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
            <BlurView><ServiceArt id={s.id} className="aspect-[4/3] rounded-[20px]" /></BlurView>
            <BlurView delay={0.1}>
              <h2 className="title">{s.title}</h2>
              <p className="lead mt-4 max-w-[32ch]">{s.tagline}</p>
              <ul className="mt-8 border-t border-hairline">
                {s.stack.map((item) => (
                  <li key={item} className="border-b border-hairline py-3.5 text-[17px]">{item}</li>
                ))}
              </ul>
            </BlurView>
          </section>
        ))}
      </div>
      <Process />
      <Cta />
    </>
  );
}
