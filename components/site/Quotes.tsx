import Image from 'next/image';

export interface Quote { content: string; author: string; image: string }

/** Client quotes: a swipeable row on small screens, a grid on larger ones. */
export default function Quotes({ quotes }: { quotes: Quote[] }) {
  return (
    <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0">
      {quotes.map((q) => (
        <li key={q.author} className="w-[82vw] max-w-[360px] flex-none snap-center md:w-[calc((100%-2.5rem)/3)]">
          <figure className="flex h-full flex-col justify-between gap-10 rounded-[20px] bg-paper p-7">
            <blockquote className="font-heading text-[23px] leading-[1.3] tracking-[-0.01em]">&ldquo;{q.content}&rdquo;</blockquote>
            <figcaption className="flex items-center gap-3 text-[15px] text-soft">
              <span className="relative h-11 w-11 flex-none overflow-hidden rounded-full bg-mist">
                <Image src={q.image} alt="" fill sizes="44px" className="object-cover object-top" />
              </span>
              {q.author}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
