import WaveLine from '@/components/art/WaveLine';
import { BlurView } from '@/components/motion/Blur';
import { CONTACT_EMAIL } from '@/lib/content';
import BookCall from './BookCall';

export default function Cta() {
  return (
    <section className="negative my-14 overflow-hidden md:my-20">
      <BlurView className="pad grid items-end gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <h2 className="display max-w-[14ch]">Let&rsquo;s talk about your project.</h2>
        <div className="min-w-0">
          <p className="lead max-w-[40ch]">Email us for pricing or project details. We&rsquo;ll reply with a clear scope and timeline.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <BookCall />
            <BookCall className="more max-w-full select-text !py-3 [overflow-wrap:anywhere]">{CONTACT_EMAIL}</BookCall>
          </div>
        </div>
      </BlurView>
      <WaveLine />
    </section>
  );
}
