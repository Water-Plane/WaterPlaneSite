import StepArt from '@/components/art/StepArt';
import { BlurView } from '@/components/motion/Blur';
import { STEPS } from '@/lib/content';

export default function Process() {
  return (
    <section className="section !pt-0">
      <div className="wrap">
        <BlurView className="mb-12 md:mb-16"><h2 className="title">Four steps. No surprises.</h2></BlurView>
        <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <BlurView delay={i * 0.08}>
                <StepArt index={i} />
                <h3 className="mt-6 text-[25px] tracking-[-0.012em]"><span className="mr-2">{i + 1}.</span>{s.title}</h3>
                <p className="mt-2 max-w-[28ch] text-[17px] leading-[1.5] text-soft">{s.text}</p>
              </BlurView>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
