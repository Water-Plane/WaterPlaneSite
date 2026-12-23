import { FocusText } from '@/components/motion/ScrollBlur';

export default function Intro() {
  return (
    <section className="band overflow-hidden px-5 py-16 sm:px-8 md:px-10 md:py-24 lg:px-14 lg:py-28">
      <FocusText
        className="statement max-w-[32ch]"
        text="We are a team of developers and designers. We build the software your business needs and keep it running."
      />
    </section>
  );
}
