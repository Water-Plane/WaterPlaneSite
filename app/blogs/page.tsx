import React from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";
import BlogsGrid from "./BlogsGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Insights, case notes and strategy writing from the WaterPlane team.",
};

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

async function getPosts(): Promise<BlogPost[]> {
  const { data } = await supabase
    .from("blog_posts")
    .select("id, slug, title, excerpt, author, published_at, cover_image, tags")
    .eq("published", true)
    .order("published_at", { ascending: false });
  return data ?? [];
}

export const revalidate = 60;

export default async function BlogsPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>
      <BlogsGrid posts={posts} />
    </div>
  );
}
