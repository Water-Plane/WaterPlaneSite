import { FocusText } from '@/components/motion/ScrollBlur';

export default function Intro() {
  return (
    <section className="overflow-hidden px-5 py-16 sm:px-8 md:px-10 md:py-24 lg:px-14 lg:py-28">
      <FocusText
        className="statement max-w-[32ch]"
        text="We are a team of developers, designers and marketers. We build your software, create your content and help you reach more customers."
      />
    </section>
  );
}
