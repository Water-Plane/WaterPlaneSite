import Link from 'next/link';
import HeroArt from '@/components/art/HeroArt';
import { BlurLoad } from '@/components/motion/Blur';
import { FadeAway } from '@/components/motion/ScrollBlur';
import BookCall from '@/components/site/BookCall';
import Lockup from '@/components/site/Lockup';

export default function Hero() {
  return (
    <section>
      <div className="band overflow-hidden px-3 pb-3 pt-20 md:px-5 md:pb-6 md:pt-[88px]">
        <FadeAway>
          <Lockup as="h1" top={{ text: 'Software', w: 5.49 }} plate="that grows your" bottom={{ text: 'business.', w: 5.04 }} />
        </FadeAway>
      </div>
      <div className="band cells md:grid-cols-[2fr_1fr_1fr]">
        <div className="cell px-5 py-7 md:px-10 md:py-9">
          <BlurLoad delay={0.5}><p className="lead max-w-[40ch]">We build websites, apps and AI tools for businesses, and support them after launch.</p></BlurLoad>
        </div>
        <BookCall className="cell negative flex items-center justify-center px-5 py-7 text-[20px] font-bold underline-offset-[6px] hover:underline" />
        <Link href="/work" className="cell flip flex items-center justify-center px-5 py-7 text-[20px] font-bold">See our work</Link>
      </div>
      <div className="band"><HeroArt /></div>
    </section>
  );
}
