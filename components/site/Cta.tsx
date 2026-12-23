import WaveLine from '@/components/art/WaveLine';
import { BlurView } from '@/components/motion/Blur';
import BookCall from './BookCall';

export default function Cta() {
  return (
    <section className="negative overflow-hidden">
      <BlurView className="pad">
        <h2 className="display">Let&rsquo;s talk about your project.</h2>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <p className="lead max-w-[40ch]">Tell us what you need on a short call. We&rsquo;ll send a clear scope, timeline and price.</p>
          <BookCall />
        </div>
      </BlurView>
      <WaveLine />
    </section>
  );
}
