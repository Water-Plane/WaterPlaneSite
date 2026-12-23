import Image from 'next/image';
import { BlurView } from '@/components/motion/Blur';

export interface Quote { content: string; author: string; image: string }

/** Client quotes in ruled cells; the first runs the full width. */
export default function Quotes({ quotes }: { quotes: Quote[] }) {
  return (
    <ul className="cells md:grid-cols-3">
      {quotes.map((q, i) => (
        <li key={q.author} className={`cell pad ${i === 0 ? 'md:col-span-3' : ''}`}>
          <BlurView className="h-full">
            <figure className="flex h-full flex-col justify-between gap-8">
              <blockquote className={i === 0 ? 'statement max-w-[24ch]' : 'subtitle'}>&ldquo;{q.content}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-4 text-[17px] font-bold">
                <span className="relative h-14 w-14 flex-none overflow-hidden border-2 border-ink">
                  <Image src={q.image} alt="" fill sizes="56px" className="object-cover object-top contrast-[1.1] grayscale" />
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
