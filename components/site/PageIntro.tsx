import { BlurLoad, BlurWords } from '@/components/motion/Blur';

export default function PageIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="wrap pb-14 pt-32 md:pb-20 md:pt-44">
      <BlurWords text={title} className="display max-w-[14ch]" />
      <BlurLoad delay={0.4}>
        <p className="lead mt-6 max-w-[36ch]">{lead}</p>
      </BlurLoad>
    </header>
  );
}
