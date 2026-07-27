import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import WorkGrid from './WorkGrid';

interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  hero_image: string;
  content: string;
}

async function getCaseStudies(): Promise<CaseStudy[]> {
  const { data, error } = await supabase
    .from('case_studies')
    .select('slug, title, category, hero_image, content')
    .order('created_at', { ascending: true });
  if (error) {
    console.error('Failed to fetch case studies:', error.message);
    return [];
  }
  return data ?? [];
}

export const revalidate = 0;

export default async function WorkPage() {
  const projects = await getCaseStudies();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>
      <WorkGrid projects={projects} />
    </div>
  );
}
