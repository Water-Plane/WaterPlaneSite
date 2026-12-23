import StepArt from '@/components/art/StepArt';
import { BlurView } from '@/components/motion/Blur';
import SectionHead from '@/components/site/SectionHead';
import { STEPS } from '@/lib/content';

export default function Process() {
  return (
    <section>
      <SectionHead title="Four steps. No surprises." />
      <ol className="band cells sm:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="cell px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:pl-14 lg:pr-8 xl:py-12">
            <BlurView delay={i * 0.08} className="flex items-start gap-6 sm:flex-col">
              <div className="flex-none"><StepArt index={i} /></div>
              <div>
                <h3 className="subtitle">{s.title}</h3>
                <p className="mt-2 max-w-[30ch] text-[17px] leading-[1.5] text-soft">{s.text}</p>
              </div>
            </BlurView>
          </li>
        ))}
      </ol>
    </section>
  );
}
