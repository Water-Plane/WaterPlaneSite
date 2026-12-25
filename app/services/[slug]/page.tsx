import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceArt from '@/components/art/ServiceArt';
import { BlurView } from '@/components/motion/Blur';
import ContactLink from '@/components/site/ContactLink';
import Cta from '@/components/site/Cta';
import JsonLd from '@/components/site/JsonLd';
import PageIntro from '@/components/site/PageIntro';
import SectionHead from '@/components/site/SectionHead';
import ServiceLinks from '@/components/site/ServiceLinks';
import WorkCard from '@/components/site/WorkCard';
import { ALL_WORK } from '@/lib/data';
import { getLanding, LANDING } from '@/lib/landing';
import { pageMeta, serviceGraph } from '@/lib/seo';

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => LANDING.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const page = getLanding(params.slug);
  return page ? pageMeta({ title: page.title, description: page.description, path: `/services/${page.slug}` }) : {};
}

const dot = (t: string) => (/[?.]$/.test(t) ? t : `${t}.`);
const pad = 'px-5 py-10 sm:px-8 md:px-10 md:py-12 lg:px-14 lg:py-16';

export default function ServicePage({ params }: Props) {
  const page = getLanding(params.slug);
  if (!page) notFound();

  const path = `/services/${page.slug}`;
  const work = page.work.slugs.flatMap((s) => ALL_WORK.filter((w) => w.slug === s));
  const related = page.related.flatMap((s) => getLanding(s) ?? []);

  return (
    <>
      <JsonLd data={serviceGraph({ name: page.name, description: page.description, path })} />
      <PageIntro
        title={page.heading}
        lead={page.lead}
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: page.name, href: path }]}
      >
        <ContactLink />
        <p className="mt-5 text-[16px] text-soft">Based in Lucknow, India. We work remotely with clients anywhere.</p>
      </PageIntro>

      <section className="cells lg:grid-cols-2">
        <ServiceArt id={page.service} className="cell negative h-[240px] p-4 sm:h-[320px] lg:h-auto lg:min-h-[440px] lg:p-10" />
        <div className="cell">
          <BlurView className={pad}>
            <h2 className="title">{dot(page.problems.title)}</h2>
            <ul className="mt-6 grid gap-4 md:mt-8">
              {page.problems.items.map((t) => (
                <li key={t} className="flex gap-4 text-[17px] leading-[1.5]"><span aria-hidden className="mt-[0.5em] h-2 w-2 flex-none bg-ink" />{t}</li>
              ))}
            </ul>
          </BlurView>
        </div>
      </section>

      <section>
        <SectionHead title={`${page.builds.title}.`} />
        <ul className="cells sm:grid-cols-2 lg:grid-cols-3">
          {page.builds.items.map((b) => (
            <li key={b.name} className="cell px-5 py-7 sm:px-8 md:px-10 md:py-9">
              <h3 className="subtitle">{b.name}</h3>
              <p className="mt-2 max-w-[40ch] text-[17px] leading-[1.5] text-soft">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cells mt-14 md:mt-20 lg:grid-cols-2">
        <div className="cell">
          <BlurView className={pad}>
            <h2 className="title">{dot(page.fit.title)}</h2>
            {page.fit.text.map((t) => <p key={t} className="mt-5 max-w-[56ch] text-[17px] leading-[1.6]">{t}</p>)}
          </BlurView>
        </div>
        <div className="cell">
          <BlurView className={pad}>
            <h2 className="title">{dot(page.cost.title)}</h2>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6]">{page.cost.text}</p>
            <ul className="mt-5 grid gap-3">
              {page.cost.items.map((t) => (
                <li key={t} className="flex gap-4 text-[17px] leading-[1.5]"><span aria-hidden className="mt-[0.5em] h-2 w-2 flex-none border border-ink" />{t}</li>
              ))}
            </ul>
          </BlurView>
        </div>
      </section>

      <section>
        <SectionHead title={`${page.work.title}.`} link={{ href: '/work', label: 'All projects' }} />
        <div className={`cells ${work.length === 3 ? 'md:grid-cols-3' : work.length === 2 ? 'sm:grid-cols-2' : ''}`}>
          {work.map((w) => <WorkCard key={w.slug} project={w} wide={work.length === 1} />)}
        </div>
      </section>

      <section>
        <SectionHead title="Common questions." />
        <dl className="cells lg:grid-cols-2">
          {page.faqs.map((f) => (
            <div key={f.q} className="cell px-5 py-7 sm:px-8 md:px-10 md:py-9 lg:px-14">
              <dt className="subtitle max-w-[34ch] font-heading font-semibold">{f.q}</dt>
              <dd className="mt-3 max-w-[60ch] text-[17px] leading-[1.6] text-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <SectionHead title="Related services." link={{ href: '/services', label: 'All services' }} />
        <ServiceLinks pages={related} className="md:grid-cols-3" />
      </section>

      <Cta />
    </>
  );
}
