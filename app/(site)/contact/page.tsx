import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import FAQs from "@/components/FAQs";
import Contact from "@/components/Contact";
import { getSiteContent } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a site assessment or quote for your flooring project.",
};

export default async function ContactPage() {
  const { pageHeaders, site, services, faqs } = await getSiteContent();

  return (
    <>
      <PageHeader {...pageHeaders.contact} />
      <ContactForm site={site} services={services} />
      <FAQs faqs={faqs} />
      <Contact />
    </>
  );
}
