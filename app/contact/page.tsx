import ContactArt from '@/components/art/ContactArt';
import { BlurView } from '@/components/motion/Blur';
import ContactForm from '@/components/site/ContactForm';
import PageIntro from '@/components/site/PageIntro';
import { CONTACT_EMAIL, CONTACT_URL } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact Us for a Project or Quote',
  description: 'Email WaterPlane about a website, app, CRM, chatbot, marketing or content project, or ask for a quote. We work remotely with clients worldwide.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Contact us." lead="Tell us about your project, or ask us for pricing." />
      <section className="cells mb-14 md:mb-20 lg:grid-cols-[1.5fr_1fr]">
        <div className="cell">
          <BlurView className="px-5 py-10 sm:px-8 md:px-10 md:py-12 lg:px-14 lg:py-16">
            <h2 className="title mb-8 md:mb-10">Send a message.</h2>
            <ContactForm />
          </BlurView>
        </div>
        <div className="cell negative flex flex-col">
          <div className="flex h-[240px] flex-1 items-center justify-center p-4 sm:h-[300px] lg:h-auto lg:p-8"><ContactArt /></div>
          <BlurView className="border-t border-line px-5 py-10 sm:px-8 md:px-10 lg:py-12">
            <h2 className="subtitle">Or email us directly.</h2>
            <p className="mt-2 text-[16px] text-soft">Based in Lucknow, India. We work remotely with clients anywhere.</p>
            <a href={CONTACT_URL} className="more mt-3 max-w-full select-text text-[17px] [overflow-wrap:anywhere]">{CONTACT_EMAIL}</a>
          </BlurView>
        </div>
      </section>
    </>
  );
}
