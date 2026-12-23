import { BlurLoad, BlurWords } from '@/components/motion/Blur';

export default function PageIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="band overflow-hidden px-5 pb-10 pt-[6.5rem] sm:px-8 md:px-10 md:pb-14 md:pt-32 lg:px-14 lg:pb-16 lg:pt-36">
      <BlurWords text={title} className="display" />
      <BlurLoad delay={0.35}><p className="lead mt-4 max-w-[48ch] md:mt-5">{lead}</p></BlurLoad>
    </header>
  );
}
