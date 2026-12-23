import Image from 'next/image';
import Link from 'next/link';
import type { WorkCardData } from '@/lib/data';

export default function WorkCard({ project, wide = false, priority = false }: { project: WorkCardData; wide?: boolean; priority?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="cell flip group flex h-full flex-col">
      <div className={`band relative ${wide ? 'aspect-[16/10] md:aspect-[2/1]' : 'aspect-[16/10]'}`}>
        <Image
          src={project.image}
          alt=""
          fill
          priority={priority}
          sizes={wide ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
          className="tone object-cover object-top"
        />
      </div>
      <div className="relative px-5 pb-7 pt-10 md:px-10 md:pb-9 md:pt-12">
        <span className="plate absolute left-5 top-0 -translate-y-1/2 text-[12px] md:left-10 md:text-[13px]">{project.category}</span>
        <h3 className={wide ? 'title' : 'subtitle uppercase'}>{project.title}</h3>
      </div>
    </Link>
  );
}
