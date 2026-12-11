import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import { getSiteContent } from "@/lib/cms/content";

export default async function Home() {
  const { services, processSteps } = await getSiteContent();

  return (
    <>
      <Hero />
      <Services services={services} />
      <Projects />
      <Industries />
      <Process processSteps={processSteps} />
      <Testimonials />
      <CallToAction />
    </>
  );
}
