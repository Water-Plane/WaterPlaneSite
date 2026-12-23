import StepArt from '@/components/art/StepArt';
import { BlurView } from '@/components/motion/Blur';
import SectionHead from '@/components/site/SectionHead';
import { STEPS } from '@/lib/content';

export default function Process() {
  return (
    <section>
      <SectionHead title="Four steps. No surprises." />
      <ol className="band cells sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.n} className="cell px-5 py-9 md:px-8 md:py-12">
            <BlurView delay={i * 0.08}>
              <StepArt index={i} />
              <h3 className="subtitle mt-10">{i + 1}. {s.title}</h3>
              <p className="mt-3 max-w-[28ch] text-[18px] leading-[1.45] text-soft">{s.text}</p>
            </BlurView>
          </li>
        ))}
      </ol>
    </section>
  );
}
