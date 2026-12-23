import Quotes, { type Quote } from '@/components/site/Quotes';
import SectionHead from '@/components/site/SectionHead';

export default function Testimonials({ quotes, title = 'What clients say.' }: { quotes: Quote[]; title?: string }) {
  if (!quotes.length) return null;
  return (
    <section>
      <SectionHead title={title} />
      <div className="band"><Quotes quotes={quotes} /></div>
    </section>
  );
}
