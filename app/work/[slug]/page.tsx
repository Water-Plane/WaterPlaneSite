import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Testimonials from "@/components/home/Testimonials";
import { FocusIn } from "@/components/motion/ScrollBlur";
import PageIntro from "@/components/site/PageIntro";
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
      <PageIntro title={project.title} lead={project.category} />

      <div className="band overflow-hidden">
        <FocusIn>
          <div className="relative aspect-[16/10] md:aspect-[2/1]">
            <Image src={card.image} alt={`${project.title} project`} fill priority sizes="100vw" className="object-cover object-top" />
          </div>
        </FocusIn>
      </div>

      <div className="band px-5 py-14 md:px-10 md:py-24">
        <div className="prose prose-lg max-w-[42rem] text-ink prose-headings:font-heading prose-headings:font-normal prose-headings:text-ink prose-h2:text-[2rem] prose-h2:leading-[1.05] prose-strong:font-bold prose-strong:text-ink prose-li:marker:text-ink prose-blockquote:border-l-[6px] prose-blockquote:border-ink prose-blockquote:font-semibold prose-blockquote:not-italic prose-blockquote:text-ink md:ml-[25%]">
          <ReactMarkdown components={{ h3: ({ children }) => <h2>{children}</h2> }}>{project.content}</ReactMarkdown>
        </div>
      </div>

      {gallery.length > 0 && (
        <div className={`band cells ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
          {gallery.map((src, i) => (
            <div key={src} className="cell relative aspect-[4/3]">
              <Image src={src} alt={`${project.title}, image ${i + 1}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-8 md:p-12" />
            </div>
          ))}
        </div>
      )}

      <Testimonials quotes={getTestimonials(project)} title="In their words." />

      <nav aria-label="Projects" className="cells md:grid-cols-[1fr_2fr]">
        <Link href="/work" className="cell flip pad flex items-end text-[20px] font-bold">All work</Link>
        <Link href={`/work/${next.slug}`} className="cell flip pad">
          <span className="text-[18px] font-bold">Next project</span>
          <span className="title mt-3 block">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
