import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Testimonials from "@/components/home/Testimonials";
import { BlurLoad, BlurView, BlurWords } from "@/components/motion/Blur";
import { FocusIn } from "@/components/motion/ScrollBlur";
import { ALL_WORK, CASE_STUDIES, getCaseStudy, getTestimonials } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) return { title: "Not Found" };
  return { title: project.title, description: `${project.title}: a ${project.category} project by WaterPlane.` };
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  const index = ALL_WORK.findIndex((p) => p.slug === project.slug);
  const card = ALL_WORK[index];
  const next = ALL_WORK[(index + 1) % ALL_WORK.length];
  const gallery = Array.from(new Set(project.galleryImages)).filter((src) => src !== card.image);

  return (
    <article>
      <header className="wrap pb-14 pt-36 md:pb-20 md:pt-48">
        <BlurWords text={project.title} className="display" />
        <BlurLoad delay={0.35}><p className="lead mt-5">{project.category}</p></BlurLoad>
      </header>

      <div className="wrap overflow-hidden">
        <FocusIn>
          <div className="card relative aspect-[16/10] border border-hairline md:aspect-[16/9]">
            <Image src={card.image} alt={`${project.title} project`} fill priority sizes="(max-width: 1120px) 100vw, 1072px" className="object-cover object-top" />
          </div>
        </FocusIn>
      </div>

      <div className="wrap py-20 md:py-28">
        <div className="prose prose-lg mx-auto max-w-[660px] prose-headings:font-heading prose-headings:font-medium prose-headings:tracking-[-0.015em] prose-headings:text-ink prose-p:text-[#45423a] prose-strong:font-semibold prose-strong:text-ink prose-li:text-[#45423a] prose-blockquote:border-clay prose-blockquote:font-heading prose-blockquote:font-normal prose-blockquote:not-italic">
          <ReactMarkdown components={{ h3: ({ children }) => <h2>{children}</h2> }}>{project.content}</ReactMarkdown>
        </div>
      </div>

      {gallery.length > 0 && (
        <div className={`wrap grid gap-5 pb-24 md:pb-36 ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
          {gallery.map((src, i) => (
            <BlurView key={src} delay={i * 0.08} className="card relative aspect-[4/3]">
              <Image src={src} alt={`${project.title}, image ${i + 1}`} fill sizes="(max-width: 768px) 100vw, 536px" className="object-contain p-8" />
            </BlurView>
          ))}
        </div>
      )}

      <Testimonials quotes={getTestimonials(project)} title="In their words." />

      <nav aria-label="Projects" className="wrap flex flex-wrap items-center justify-between gap-4 py-16">
        <Link href="/work" className="more">All work</Link>
        <Link href={`/work/${next.slug}`} className="more">Next: {next.title}</Link>
      </nav>
    </article>
  );
}
