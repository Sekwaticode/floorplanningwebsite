import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import CallToAction from "@/components/CallToAction";
import { getSiteContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { pageHeaders } = await getSiteContent();
  return pageMetadata({
    title: "Flooring Services: Epoxy, PU, Polished Concrete & Terrazzo",
    description:
      "Epoxy and resin floors, PU flooring, polished concrete, floor sealing, decorative and terrazzo finishes, floor repairs, refurbishment and re-sealing.",
    path: "/services",
    image: pageHeaders.services.image,
    imageAlt: pageHeaders.services.imageAlt,
  });
}

export default async function ServicesPage() {
  const { pageHeaders, services, sections: show } = await getSiteContent();

  return (
    <>
      <PageHeader {...pageHeaders.services} />
      {show.services && <Services services={services} />}
      {show.projects && <Projects />}
      {show.cta && <CallToAction />}
    </>
  );
}
