import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import { getSiteContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { pageHeaders } = await getSiteContent();
  return pageMetadata({
    title: "Industrial, Commercial & Residential Flooring",
    description:
      "Flooring systems for factories, warehouses, hotels, healthcare, offices, retail, schools and homes, specified for the traffic, chemicals and hygiene each space demands.",
    path: "/industries",
    image: pageHeaders.industries.image,
    imageAlt: pageHeaders.industries.imageAlt,
  });
}

export default async function IndustriesPage() {
  const { pageHeaders, sections: show } = await getSiteContent();

  return (
    <>
      <PageHeader {...pageHeaders.industries} />
      {show.industries && <Industries />}
      {show.testimonials && <Testimonials />}
      {show.cta && <CallToAction title="Not sure which system fits?" />}
    </>
  );
}
