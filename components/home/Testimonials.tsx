import { BlurView } from '@/components/motion/Blur';
import Quotes, { type Quote } from '@/components/site/Quotes';

export default function Testimonials({ quotes, title = 'What clients say.' }: { quotes: Quote[]; title?: string }) {
  if (!quotes.length) return null;
  return (
    <section className="section overflow-hidden bg-mist">
      <div className="wrap">
        <BlurView className="mb-12 text-center md:mb-16">
          <h2 className="title">{title}</h2>
        </BlurView>
        <BlurView delay={0.1}><Quotes quotes={quotes} /></BlurView>
      </div>
    </section>
  );
}
