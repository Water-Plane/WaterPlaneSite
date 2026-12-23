import Link from 'next/link';
import HeroArt from '@/components/art/HeroArt';
import { BlurLoad, BlurWords } from '@/components/motion/Blur';
import { FadeAway } from '@/components/motion/ScrollBlur';
import BookCall from '@/components/site/BookCall';

export default function Hero() {
  return (
    <section>
      <FadeAway className="wrap pt-28 md:pt-40">
        <div className="grid items-end gap-8 md:grid-cols-[1.7fr_1fr] md:gap-12">
          <BlurWords text="Software that grows your business." className="display max-w-[12ch]" />
          <div className="md:pb-2">
            <BlurLoad delay={0.45}>
              <p className="lead max-w-[34ch]">We build websites, apps and AI tools for businesses, and support them after launch.</p>
            </BlurLoad>
            <BlurLoad delay={0.6} className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <BookCall />
              <Link href="/work" className="more">See our work</Link>
            </BlurLoad>
          </div>
        </div>
      </FadeAway>
      <BlurLoad delay={0.5} className="wrap mt-12 md:mt-16">
        <div className="card !bg-sand"><HeroArt /></div>
      </BlurLoad>
    </section>
  );
}
