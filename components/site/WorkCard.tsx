import Image from 'next/image';
import Link from 'next/link';
import type { WorkCardData } from '@/lib/data';

const TINTS = ['bg-sand', 'bg-lilac', 'bg-foam', 'bg-sage', 'bg-clay'];

export default function WorkCard({ project, index, wide = false, priority = false }: { project: WorkCardData; index: number; wide?: boolean; priority?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className={`overflow-hidden rounded-[20px] px-6 pt-6 md:px-12 md:pt-12 ${TINTS[index % TINTS.length]}`}>
        <div className={`zoom relative origin-bottom overflow-hidden rounded-t-[12px] bg-paper shadow-[0_0_40px_rgba(26,25,21,0.14)] ${wide ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
          <Image
            src={project.image}
            alt=""
            fill
            priority={priority}
            sizes={wide ? '(max-width: 1200px) 100vw, 1040px' : '(max-width: 768px) 100vw, 470px'}
            className="object-cover object-top"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-6 pt-5">
        <h3 className="text-[25px] tracking-[-0.012em]">{project.title}</h3>
        <span className="text-[16px] text-soft">{project.category}</span>
      </div>
    </Link>
  );
}
