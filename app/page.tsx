import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import CaseStudies from "@/components/home/CaseStudies";
import Testimonials from "@/components/home/Testimonials";
import CtaZoom from "@/components/home/CtaZoom";
import { CASE_STUDIES } from "@/lib/data";

export default function Home() {
  const projects = CASE_STUDIES.map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    hero_image: c.heroImage,
  }));

  const testimonials = CASE_STUDIES.flatMap((c) =>
    c.testimonials.map((t) => ({ ...t, projectTitle: c.title }))
  );

  return (
    <div className="flex flex-col w-full bg-[#080808]">
      <Hero />
      <Intro caseCount={CASE_STUDIES.length} />
      <Services />
      <Process />
      <CaseStudies projects={projects} />
      <Testimonials testimonials={testimonials} />
      <CtaZoom />
    </div>
  );
}
