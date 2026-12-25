import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Testimonials from "@/components/home/Testimonials";
import { FocusIn } from "@/components/motion/ScrollBlur";
import PageIntro from "@/components/site/PageIntro";
import SectionHead from "@/components/site/SectionHead";
import ServiceLinks from "@/components/site/ServiceLinks";
import { ALL_WORK, CASE_STUDIES, getCaseStudy, getTestimonials } from "@/lib/data";
import { landingsForWork } from "@/lib/landing";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) return { title: "Not Found" };
  return pageMeta({ title: project.seoTitle, description: project.summary, path: `/work/${project.slug}`, image: project.heroImage });
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  const index = ALL_WORK.findIndex((p) => p.slug === project.slug);
  const card = ALL_WORK[index];
  const next = ALL_WORK[(index + 1) % ALL_WORK.length];
  const services = landingsForWork(project.slug);
  const gallery = Array.from(new Set(project.galleryImages)).filter((src) => src !== card.image);

  return (
    <article>
      <PageIntro title={project.title} lead={project.category} crumbs={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }, { name: project.title, href: `/work/${project.slug}` }]} />

      <div className="overflow-hidden">
        <FocusIn>
          <div className="group relative aspect-[16/9] lg:aspect-[2/1]">
            <Image src={card.image} alt={`${project.title} project`} fill priority sizes="(max-width: 1440px) 100vw, 1440px" className="tone object-cover object-top" />
          </div>
        </FocusIn>
      </div>

      <div className="px-5 py-12 sm:px-8 md:px-10 md:py-20 lg:px-14 lg:py-24">
        <div className="prose mx-auto max-w-[42rem] text-[17px] leading-[1.7] text-ink prose-headings:font-heading prose-headings:font-semibold prose-headings:text-ink prose-h2:mb-4 prose-h2:mt-12 prose-h2:text-[1.5rem] prose-h2:leading-[1.2] prose-h2:tracking-[-0.018em] prose-strong:font-semibold prose-strong:text-ink prose-li:marker:text-soft prose-blockquote:border-l-2 prose-blockquote:border-ink prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-ink md:text-[18px] md:prose-h2:text-[1.75rem] [&>h2:first-child]:mt-0 [&_blockquote_p]:before:!content-none [&_blockquote_p]:after:!content-none">
          <ReactMarkdown components={{ h3: ({ children }) => <h2>{children}</h2> }}>{project.content.replace(/^### \d+\. /gm, "### ")}</ReactMarkdown>
        </div>
      </div>

      {gallery.length > 0 && (
        <div className={`cells ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
          {gallery.map((src, i) => (
            <div key={src} className={`cell group relative ${gallery.length > 1 ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[2/1]"}`}>
              <Image src={src} alt={`${project.title}, image ${i + 1}`} fill sizes={gallery.length > 1 ? "(max-width: 767px) 100vw, 50vw" : "100vw"} className="tone object-contain p-6 sm:p-10 lg:p-14" />
            </div>
          ))}
        </div>
      )}

      <Testimonials quotes={getTestimonials(project)} title="In their words." />

      {services.length > 0 && (
        <section>
          <SectionHead title="Services like this." />
          <ServiceLinks pages={services} className={services.length > 1 ? "md:grid-cols-2" : ""} />
        </section>
      )}

      <nav aria-label="Projects" className="cells my-14 grid-cols-[auto_1fr] md:my-20">
        <Link href="/work" className="cell flip flex items-center px-5 py-8 text-[16px] font-medium sm:px-8 md:px-10 md:py-10 lg:px-14">All work</Link>
        <Link href={`/work/${next.slug}`} className="cell flip px-5 py-8 text-right sm:px-8 md:px-10 md:py-10 lg:px-14">
          <span className="block text-[15px] text-soft">Next project</span>
          <span className="subtitle mt-1 block font-heading font-semibold">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
