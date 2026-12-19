import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import CaseStudies from "@/components/home/CaseStudies";
import Testimonials from "@/components/home/Testimonials";
import CtaZoom from "@/components/home/CtaZoom";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const { data: featured } = await supabase
    .from("case_studies")
    .select("slug, title, category, hero_image")
    .eq("featured_home", true)
    .order("created_at", { ascending: true });

  const { data: all } = await supabase
    .from("case_studies")
    .select("title, testimonials")
    .order("created_at", { ascending: true });

  const testimonials = (all ?? []).flatMap((p) =>
    (p.testimonials ?? []).map((t: { content: string; author: string; image: string }) => ({
      ...t,
      projectTitle: p.title,
    }))
  );

  return (
    <div className="flex flex-col w-full bg-[#080808]">
      <Hero />
      <Intro caseCount={(all ?? []).length} />
      <Services />
      <CaseStudies projects={featured ?? []} />
      <Testimonials testimonials={testimonials} />
      <CtaZoom />
    </div>
  );
}
