import { FooterSection } from "@/components/ui/footer-section";
import { getSiteContent } from "@/lib/cms/content";

const Footer = async () => {
  const { site } = await getSiteContent();
  return (
    <div className="block">
      <FooterSection site={site} />
    </div>
  );
};

export default Footer;
