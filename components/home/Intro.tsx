import { FocusText } from '@/components/motion/ScrollBlur';

export default function Intro() {
  return (
    <section className="py-28 md:py-44">
      <div className="wrap">
        <FocusText
          className="title max-w-[26ch]"
          text="We are a team of developers and designers. We build the software your business needs and keep it running."
        />
      </div>
    </section>
  );
}
