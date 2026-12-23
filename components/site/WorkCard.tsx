import Image from 'next/image';
import Link from 'next/link';
import type { WorkCardData } from '@/lib/data';

export default function WorkCard({ project, wide = false, priority = false }: { project: WorkCardData; wide?: boolean; priority?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="cell flip group flex h-full flex-col">
      <div className={`band relative aspect-[16/9] overflow-hidden ${wide ? 'lg:aspect-[2/1]' : ''}`}>
        {/* Greyscale until hovered; screens without hover show the real colours */}
        <Image
          src={project.image}
          alt=""
          fill
          priority={priority}
          sizes={wide ? '(max-width: 1440px) 100vw, 1440px' : '(max-width: 767px) 100vw, (max-width: 1440px) 50vw, 720px'}
          className="tone object-cover object-top [@media(hover:none)]:!filter-none"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-5 py-6 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6 sm:px-8 md:px-10 md:py-7 lg:px-14">
        <h3 className={wide ? 'title' : 'subtitle'}>{project.title}</h3>
        <span className="text-[15px] text-soft md:text-[16px]">{project.category}</span>
      </div>
    </Link>
  );
}
