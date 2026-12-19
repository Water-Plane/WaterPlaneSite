'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import LineReveal from '@/components/ui/LineReveal';
import PageHero from '@/components/ui/PageHero';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  published_at: string;
  cover_image: string;
  tags: string[];
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/blogs/${post.slug}`} data-cursor="READ" className="group block">
        {/* Cover image */}
        {post.cover_image && (
          <div className="relative w-full overflow-hidden mb-5" style={{ aspectRatio: '16/9' }}>
            <Image
              src={post.cover_image}
              alt={post.title}
              fill
              className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {(post.tags ?? []).slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[9px] uppercase tracking-[0.2em] text-[#f0ede6]/40"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h2
          className="font-heading text-[#f0ede6] mb-3 group-hover:text-white transition-colors tracking-tight"
          style={{ fontSize: 'clamp(1rem, 1.8vw, 1.5rem)', lineHeight: 1.2 }}
        >
          {post.title}
        </h2>

        {/* Thin line separator */}
        <div className="mb-4 text-[#f0ede6]/15">
          <LineReveal />
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#f0ede6]/40">{post.author}</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#f0ede6]/30">{post.published_at}</span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BlogsGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <>
      <PageHero eyebrow="( Journal )" lines={['INSIGHTS.']} sub="Strategy, culture, and behind-the-scenes from the WaterPlane team." count={posts.length} />

      <section className="px-6 md:px-8 py-20">
        {posts.length === 0 ? (
          <p className="text-[#f0ede6]/30 text-sm uppercase tracking-[0.2em]">No posts yet — check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {posts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
