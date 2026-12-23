import WaveLine from '@/components/art/WaveLine';
import { BlurView } from '@/components/motion/Blur';
import BookCall from './BookCall';

export default function Cta() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="card !bg-brand text-paper">
          <BlurView className="px-7 pb-10 pt-16 md:px-16 md:pt-24">
            <h2 className="display max-w-[12ch]">Let&rsquo;s talk about your project.</h2>
            <p className="mt-6 max-w-[42ch] text-[19px] leading-[1.5]">Tell us what you need on a short call. We&rsquo;ll send a clear scope, timeline and price.</p>
            <div className="mt-9"><BookCall className="btn btn-light" /></div>
          </BlurView>
          <WaveLine />
        </div>
      </div>
    </section>
  );
}
