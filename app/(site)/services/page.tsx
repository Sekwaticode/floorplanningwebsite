import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import CallToAction from "@/components/CallToAction";
import { getSiteContent } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Epoxy and resin, PU, polished concrete, floor sealing, decorative flooring, terrazzo, repairs and maintenance.",
};

export default async function ServicesPage() {
  const { pageHeaders, services } = await getSiteContent();

  return (
    <>
      <PageHeader {...pageHeaders.services} />
      <Services services={services} />
      <Projects />
      <CallToAction />
    </>
  );
}
