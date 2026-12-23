import Link from 'next/link';
import { BlurView } from '@/components/motion/Blur';

export default function SectionHead({ title, link }: { title: string; link?: { href: string; label: string } }) {
  return (
    <div className="band pad overflow-hidden">
      <BlurView className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <h2 className="title">{title}</h2>
        {link && <Link href={link.href} className="more mb-1 md:mb-2">{link.label}</Link>}
      </BlurView>
    </div>
  );
}
