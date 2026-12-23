import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import CaseStudies from "@/components/home/CaseStudies";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import Cta from "@/components/site/Cta";
import { CASE_STUDIES, getTestimonials } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <CaseStudies />
      <Process />
      <Testimonials quotes={CASE_STUDIES.flatMap(getTestimonials)} />
      <Cta />
    </>
  );
}
