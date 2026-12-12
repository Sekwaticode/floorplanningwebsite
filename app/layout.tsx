import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { getSiteContent } from "@/lib/cms/content";
import { defaultShareImage, siteUrl } from "@/lib/seo";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const description =
  "Specialist flooring contractor in South Africa: epoxy and resin, PU, polished concrete, floor sealing, decorative flooring, terrazzo, floor repairs and re-sealing.";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSiteContent();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: `%s | ${site.name}`,
      default: `${site.name} | ${site.tagline}`,
    },
    description,
    applicationName: site.name,
    openGraph: {
      type: "website",
      locale: "en_ZA",
      siteName: site.name,
      description,
      images: [defaultShareImage],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#1c1917",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={interTight.variable}>
      <body>{children}</body>
    </html>
  );
}
