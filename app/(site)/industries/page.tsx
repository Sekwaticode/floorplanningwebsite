import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import { getSiteContent } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Flooring for industrial, logistics, hospitality, healthcare, commercial, retail, education and residential spaces.",
};

export default async function IndustriesPage() {
  const { pageHeaders } = await getSiteContent();

  return (
    <>
      <PageHeader {...pageHeaders.industries} />
      <Industries />
      <Testimonials />
      <CallToAction title="Not sure which system fits?" />
    </>
  );
}
