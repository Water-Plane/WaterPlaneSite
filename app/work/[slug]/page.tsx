import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import CaseHero from "@/components/work/CaseHero";
import TestimonialScroll from "@/components/work/TestimonialScroll";
import type { Metadata } from "next";

interface Testimonial {
  content: string;
  author: string;
  image: string;
}

interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  hero_image: string;
  content: string;
  gallery_images: string[];
  testimonials: Testimonial[];
}

async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const { data } = await supabase
    .from("case_studies")
    .select("*")
    .eq("slug", slug)
    .single();
  return data ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getCaseStudy(slug);
  if (!project) return { title: "Not Found" };
  return { title: project.title, description: project.category };
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getCaseStudy(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>

      <CaseHero project={project} />

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-2xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none
              prose-headings:font-heading prose-headings:text-[#f0ede6]
              prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
              prose-p:text-[#f0ede6]/70 prose-p:leading-relaxed
              prose-strong:text-[#f0ede6]
              prose-blockquote:border-l-4 prose-blockquote:border-[#f0ede6]/30 prose-blockquote:text-[#f0ede6]/60 prose-blockquote:not-italic
              prose-li:text-[#f0ede6]/70
              prose-a:text-[#f0ede6] prose-a:underline">
            <ReactMarkdown>{project.content}</ReactMarkdown>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {(project.gallery_images ?? []).length > 0 && (
        <section className="py-12 px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(project.gallery_images ?? []).map((img, i) => (
              <div
                key={i}
                className="relative overflow-hidden group"
                style={{ aspectRatio: '16/9' }}
              >
                <Image
                  src={img}
                  alt={`${project.title} gallery ${i + 1}`}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {project.testimonials?.length > 0 && (
        <TestimonialScroll testimonials={project.testimonials} />
      )}

      {/* Back link */}
      <section className="py-16 px-8 border-t" style={{ borderColor: 'rgba(240,237,230,0.1)' }}>
        <a
          href="/work"
          className="text-[11px] font-mono text-[#f0ede6]/40 hover:text-[#f0ede6] transition-colors uppercase tracking-[0.2em]"
        >
          ← All Work
        </a>
      </section>
    </div>
  );
}
