import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import FAQs from "@/components/FAQs";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { getSiteContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { pageHeaders } = await getSiteContent();
  return pageMetadata({
    title: "Contact Us – Request a Flooring Quote",
    description:
      "Request a free site assessment or quote for epoxy, PU, polished concrete or decorative flooring. Tell us about your floor and we'll recommend the right system.",
    path: "/contact",
    image: pageHeaders.contact.image,
    imageAlt: pageHeaders.contact.imageAlt,
  });
}

export default async function ContactPage() {
  const { pageHeaders, site, services, faqs, sections: show } = await getSiteContent();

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
      <PageHeader {...pageHeaders.contact} />
      <ContactForm site={site} services={services} />
      {show.faqs && <FAQs faqs={faqs} />}
      {show.contact && <Contact />}
    </>
  );
}
