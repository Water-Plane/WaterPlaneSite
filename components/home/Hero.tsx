import Link from 'next/link';
import HeroArt from '@/components/art/HeroArt';
import { BlurLoad, BlurWords } from '@/components/motion/Blur';
import { FadeAway } from '@/components/motion/ScrollBlur';
import ContactLink from '@/components/site/ContactLink';

export default function Hero() {
  return (
    <section>
      <div className="overflow-hidden px-5 pb-12 pt-28 sm:px-8 md:px-10 md:pb-16 md:pt-36 lg:px-14 lg:pb-20 lg:pt-40">
        <FadeAway>
          <div className="grid items-end gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <BlurWords text="Software that grows your business." className="display max-w-[14ch]" />
            <div>
              <BlurLoad delay={0.45}>
                <p className="lead max-w-[40ch]">We build websites, apps and AI tools, and handle marketing and content for your business.</p>
              </BlurLoad>
              <BlurLoad delay={0.6} className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <ContactLink />
                <Link href="/work" className="more !py-3">See our work</Link>
              </BlurLoad>
            </div>
          </div>
        </FadeAway>
      </div>
      <div className="border border-line"><HeroArt /></div>
    </section>
  );
}
