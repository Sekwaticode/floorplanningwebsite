import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppChat from "@/components/WhatsAppChat";
import JsonLd from "@/components/JsonLd";
import { getSiteContent } from "@/lib/cms/content";
import { absoluteUrl, defaultShareImage, logoPath } from "@/lib/seo";

/** Public website chrome: header, footer and the WhatsApp button. */
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { site, services } = await getSiteContent();

  // Describes the business to search engines (Google business details, AI answers).
  const business = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": absoluteUrl("/#business"),
        name: site.name,
        slogan: site.tagline,
        description:
          "Specialist flooring and surface-solutions company providing epoxy, PU, polished concrete, floor sealing, decorative, terrazzo and floor refurbishment services.",
        url: absoluteUrl("/"),
        logo: absoluteUrl(logoPath),
        image: absoluteUrl(defaultShareImage.url),
        telephone: site.phone,
        email: site.email,
        areaServed: { "@type": "Country", name: "South Africa" },
        sameAs: site.socials.map((s) => s.href).filter((href) => /^https?:\/\//.test(href)),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Flooring services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: site.name,
        url: absoluteUrl("/"),
        publisher: { "@id": absoluteUrl("/#business") },
        inLanguage: "en-ZA",
      },
    ],
  };

  return (
    <>
      <JsonLd data={business} />
      <Header siteName={site.name} />
      <main>{children}</main>
      <Footer />
      <WhatsAppChat whatsapp={site.whatsapp} />
    </>
  );
}
