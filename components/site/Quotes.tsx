import Image from 'next/image';
import { BlurView } from '@/components/motion/Blur';

export interface Quote { content: string; author: string; image: string }

/** Client quotes in ruled cells; the first runs the full width. */
export default function Quotes({ quotes }: { quotes: Quote[] }) {
  return (
    <ul className="cells sm:grid-cols-2 lg:grid-cols-3">
      {quotes.map((q, i) => (
        <li key={q.author} className={`cell px-5 sm:px-8 md:px-10 ${i === 0 ? 'py-10 sm:col-span-2 md:py-14 lg:col-span-3 lg:px-14 lg:py-16' : 'py-8 md:py-10 lg:pl-14 lg:pr-8'}`}>
          <BlurView className="h-full">
            <figure className="flex h-full flex-col justify-between gap-7">
              <blockquote className={i === 0 ? 'statement max-w-[34ch]' : 'subtitle font-heading font-medium'}>&ldquo;{q.content}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-4 text-[16px] text-soft">
                <span className="relative h-12 w-12 flex-none overflow-hidden bg-wash">
                  <Image src={q.image} alt="" fill sizes="48px" className="object-cover object-top contrast-[1.1] grayscale" />
                </span>
                {q.author}
              </figcaption>
            </figure>
          </BlurView>
        </li>
      ))}
    </ul>
  );
}
