import { BlurLoad, BlurWords } from '@/components/motion/Blur';

export default function PageIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="band pad overflow-hidden !pt-28 md:!pt-36">
      <BlurWords text={title} className="display" />
      <BlurLoad delay={0.4}><p className="lead mt-6 max-w-[36ch] md:mt-8">{lead}</p></BlurLoad>
    </header>
  );
}
