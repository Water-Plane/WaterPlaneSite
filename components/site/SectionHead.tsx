import Link from 'next/link';
import { BlurView } from '@/components/motion/Blur';

export default function SectionHead({ title, link }: { title: string; link?: { href: string; label: string } }) {
  return (
    <div className="band overflow-hidden px-5 pb-8 pt-14 sm:px-8 md:px-10 md:pb-10 md:pt-20 lg:px-14 lg:pt-20">
      <BlurView className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="title">{title}</h2>
        {link && <Link href={link.href} className="more -my-2 !py-3">{link.label}</Link>}
      </BlurView>
    </div>
  );
}
