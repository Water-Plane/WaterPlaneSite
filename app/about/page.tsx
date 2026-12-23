import type { Metadata } from 'next';
import Image from 'next/image';
import { BlurView } from '@/components/motion/Blur';
import { FocusIn, FocusText } from '@/components/motion/ScrollBlur';
import Cta from '@/components/site/Cta';
import PageIntro from '@/components/site/PageIntro';
import { TEAM } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description: 'WaterPlane is an IT services team in Lucknow, India. We build websites, apps and AI tools for businesses.',
};

const APPROACH = [
  { title: 'Build first.', text: 'We design and develop your website, app or internal tool, from first plan to launch.' },
  { title: 'Grow next.', text: 'After launch we help with content, ads and automation so your product brings in customers.' },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About WaterPlane." lead="An IT services team in Lucknow, India." />

      <div className="wrap overflow-hidden">
        <FocusIn>
          <Image src="/journey.jpg" alt="Two members of the WaterPlane team at their desks" width={1005} height={608} priority sizes="(max-width: 1120px) 100vw, 1072px" className="aspect-[16/9] w-full rounded-[20px] object-cover" />
        </FocusIn>
      </div>

      <section className="wrap py-32 md:py-48">
        <FocusText
          className="title max-w-[26ch]"
          text="We started small in 2024. Today we help businesses get online, automate their work and build the software they need."
        />
      </section>

      <section className="wrap grid gap-5 md:grid-cols-2">
        {APPROACH.map((a, i) => (
          <BlurView key={a.title} delay={i * 0.08} className="card p-8 md:p-12">
            <h2 className="subtitle">{a.title}</h2>
            <p className="lead mt-4">{a.text}</p>
          </BlurView>
        ))}
      </section>

      <section className="wrap pt-24 md:pt-36">
        <BlurView className="mb-12 md:mb-16"><h2 className="title">Our team.</h2></BlurView>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
          {TEAM.map((m, i) => (
            <li key={m.name}>
              <BlurView delay={(i % 3) * 0.08}>
                <div className="card relative aspect-square">
                  <Image src={m.image} alt={m.name} fill sizes="(max-width: 768px) 50vw, 345px" className="object-cover" />
                </div>
                <h3 className="mt-4 text-[21px]">{m.name}</h3>
                <p className="text-[15px] text-soft">{m.role}</p>
              </BlurView>
            </li>
          ))}
        </ul>
      </section>

      <Cta />
    </>
  );
}
