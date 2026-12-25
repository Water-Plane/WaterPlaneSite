import ServiceArt from '@/components/art/ServiceArt';
import Process from '@/components/home/Process';
import { BlurView } from '@/components/motion/Blur';
import Cta from '@/components/site/Cta';
import PageIntro from '@/components/site/PageIntro';
import ServiceLinks from '@/components/site/ServiceLinks';
import { SERVICES } from '@/lib/content';
import { LANDING } from '@/lib/landing';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Software, AI, Marketing and Content Services',
  description: 'Our services: website and app development, custom CRM and ERP software, AI chatbots, social media marketing, video editing and design, for clients worldwide.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="What we do." lead="Web, automation, marketing and content for growing businesses." />
      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className="cells -scroll-mt-4 lg:grid-cols-2">
          <ServiceArt
            id={s.id}
            className={`cell h-[240px] p-4 sm:h-[320px] md:h-[380px] lg:h-auto lg:min-h-[480px] lg:p-10 ${i % 2 ? 'negative lg:order-2' : ''}`}
          />
          <div className="cell flex flex-col justify-between">
            <BlurView className="px-5 pb-8 pt-10 sm:px-8 md:px-10 md:pb-10 md:pt-12 lg:px-14 lg:pt-16">
              <h2 className="title">{s.title}</h2>
              <p className="lead mt-3 max-w-[40ch] md:mt-4">{s.tagline}</p>
            </BlurView>
            <ul className="sm:grid sm:grid-cols-2 sm:gap-px sm:border-t sm:border-line sm:bg-line lg:block lg:border-0 lg:bg-transparent">
              {s.items.map((item) => (
                <li key={item.name} className="border-t border-line bg-paper px-5 py-5 sm:border-0 sm:px-8 sm:last:odd:col-span-2 md:px-10 lg:border-t lg:px-14">
                  <h3 className="font-sans text-[17px] leading-snug">{item.name}</h3>
                  <p className="mt-1 max-w-[56ch] text-[16px] leading-[1.5] text-soft">{item.text}</p>
                </li>
              ))}
            </ul>
            <ServiceLinks pages={LANDING.filter((l) => l.service === s.id)} className="border-x-0 border-b-0" />
          </div>
        </section>
      ))}
      <Process />
      <Cta />
    </>
  );
}
