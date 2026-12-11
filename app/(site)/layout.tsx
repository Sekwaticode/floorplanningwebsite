import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppChat from "@/components/WhatsAppChat";
import { getSiteContent } from "@/lib/cms/content";

/** Public website chrome: header, footer and the WhatsApp button. */
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { site } = await getSiteContent();

  return (
    <>
      <Header siteName={site.name} />
      <main>{children}</main>
      <Footer />
      <WhatsAppChat whatsapp={site.whatsapp} />
    </>
  );
}
