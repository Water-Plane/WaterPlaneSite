import { FocusText } from '@/components/motion/ScrollBlur';

export default function Intro() {
  return (
    <section className="band pad overflow-hidden !py-20 md:!py-32">
      <FocusText
        className="statement max-w-[24ch]"
        text="We are a team of developers and designers. We build the software your business needs and keep it running."
      />
    </section>
  );
}
