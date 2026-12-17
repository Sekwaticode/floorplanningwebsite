import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSiteContent();
  return pageMetadata({
    title: `${site.name} | Epoxy, PU & Polished Concrete Flooring in South Africa`,
    description:
      "Specialist flooring contractor in South Africa. Seamless epoxy and resin, PU, polished concrete, decorative and terrazzo floors, plus floor repairs and re-sealing. Request a site assessment.",
    path: "/",
    absoluteTitle: true,
  });
}

export default async function Home() {
  const { services, processSteps, sections: show } = await getSiteContent();

  return (
    <>
      {show.hero && <Hero />}
      {show.services && <Services services={services} />}
      {show.projects && <Projects />}
      {show.industries && <Industries />}
      {show.process && <Process processSteps={processSteps} />}
      {show.testimonials && <Testimonials />}
      {show.cta && <CallToAction />}
    </>
  );
}
