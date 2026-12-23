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
      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className="band cells md:grid-cols-2">
          <ServiceArt id={s.id} className={`cell min-h-[300px] p-4 md:min-h-[520px] ${i % 2 ? 'negative md:order-2' : ''}`} />
          <div className="cell flex flex-col justify-between">
            <BlurView className="pad">
              <h2 className="title !text-[clamp(2.25rem,4.6vw,4.75rem)]">{s.title}</h2>
              <p className="lead mt-6 max-w-[32ch]">{s.tagline}</p>
            </BlurView>
            <ul>
              {s.stack.map((item) => (
                <li key={item} className="border-t-2 border-ink px-5 py-4 text-[19px] font-semibold md:px-10">{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <Process />
      <Cta />
    </>
  );
}
