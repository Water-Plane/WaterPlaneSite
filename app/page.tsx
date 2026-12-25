import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import CaseStudies from "@/components/home/CaseStudies";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import Cta from "@/components/site/Cta";
import JsonLd from "@/components/site/JsonLd";
import { CASE_STUDIES, getTestimonials } from "@/lib/data";
import { pageMeta, siteGraph } from "@/lib/seo";

const description = "WaterPlane builds websites, apps, custom CRM software and AI chatbots, and handles marketing and content, for businesses worldwide. Based in Lucknow, India.";

export const metadata = pageMeta({ title: "WaterPlane | App, Website and CRM Development Company", description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={siteGraph(description)} />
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
