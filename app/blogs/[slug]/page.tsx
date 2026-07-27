import React from "react";
import { supabase } from "@/lib/supabase";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  published_at: string;
  cover_image: string;
  content: string;
  tags: string[];
}

async function getPost(slug: string): Promise<BlogPost | null> {
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();
  return data ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Not Found" };
  return { title: post.title, description: post.excerpt };
}

export const revalidate = 60;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>

      {/* Cover image hero */}
      {post.cover_image && (
        <div className="relative w-full" style={{ maxHeight: '60vh', height: '60vh' }}>
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-cover"
            priority
            style={{ opacity: 0.5 }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #080808 10%, transparent 60%)' }} />

          {/* Title overlaid */}
          <div className="absolute bottom-0 left-0 right-0 px-8 pb-10">
            <h1
              className="font-heading leading-tight tracking-[-0.02em] text-[#f0ede6]"
              style={{ fontSize: 'clamp(2rem, 5vw, 6rem)' }}
            >
              {post.title}
            </h1>
          </div>
        </div>
      )}

      <article className="px-8 py-16 max-w-2xl mx-auto">
        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-6">
          {(post.tags ?? []).map((tag) => (
            <span
              key={tag}
              className="text-[9px] uppercase tracking-[0.25em] text-[#f0ede6]/40 border border-[#f0ede6]/15 px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Author + date */}
        <div className="flex items-center gap-6 mb-12 pb-8 border-b" style={{ borderColor: 'rgba(240,237,230,0.1)' }}>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/50">{post.author}</span>
          <span className="text-[#f0ede6]/20">·</span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#f0ede6]/40">{post.published_at}</span>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none
            prose-headings:font-heading prose-headings:text-[#f0ede6]
            prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
            prose-p:text-[#f0ede6]/70 prose-p:leading-relaxed
            prose-strong:text-[#f0ede6]
            prose-blockquote:border-l-4 prose-blockquote:border-[#f0ede6]/30 prose-blockquote:text-[#f0ede6]/60 prose-blockquote:not-italic
            prose-li:text-[#f0ede6]/70
            prose-a:text-[#f0ede6] prose-a:underline">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Back link */}
        <div className="mt-20 pt-8 border-t" style={{ borderColor: 'rgba(240,237,230,0.1)' }}>
          <a
            href="/blogs"
            className="text-[11px] font-mono text-[#f0ede6]/40 hover:text-[#f0ede6] transition-colors uppercase tracking-[0.2em]"
          >
            ← Back to Insights
          </a>
        </div>
      </article>
    </div>
  );
}
