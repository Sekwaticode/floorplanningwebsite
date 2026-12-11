import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import ValuesGrid from "@/components/ValuesGrid";
import Process from "@/components/Process";
import FAQs from "@/components/FAQs";
import CallToAction from "@/components/CallToAction";
import { getSiteContent } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "A South African specialist flooring and surface-solutions company providing high-performance flooring systems.",
};

export default async function AboutPage() {
  const { pageHeaders, processSteps, faqs } = await getSiteContent();

  return (
    <>
      <PageHeader {...pageHeaders.about} />
      <About />
      <ValuesGrid />
      <Process processSteps={processSteps} />
      <FAQs faqs={faqs} />
      <CallToAction />
    </>
  );
}
