import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import ValuesGrid from "@/components/ValuesGrid";
import Process from "@/components/Process";
import FAQs from "@/components/FAQs";
import CallToAction from "@/components/CallToAction";
import JsonLd from "@/components/JsonLd";
import { getSiteContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { pageHeaders } = await getSiteContent();
  return pageMetadata({
    title: "About Us – Specialist Flooring Contractors",
    description:
      "A South African specialist flooring and surface-solutions company. Proper surface preparation, quality materials and skilled installation for floors built to last.",
    path: "/about",
    image: pageHeaders.about.image,
    imageAlt: pageHeaders.about.imageAlt,
  });
}

export default async function AboutPage() {
  const { pageHeaders, processSteps, faqs, sections: show } = await getSiteContent();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {show.faqs && <JsonLd data={faqSchema} />}
      <PageHeader {...pageHeaders.about} />
      {show.about && <About />}
      {show.values && <ValuesGrid />}
      {show.process && <Process processSteps={processSteps} />}
      {show.faqs && <FAQs faqs={faqs} />}
      {show.cta && <CallToAction />}
    </>
  );
}
