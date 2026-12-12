import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/content";

/**
 * The site's public address, used for canonical links, the sitemap and social
 * previews. Set NEXT_PUBLIC_SITE_URL (e.g. https://surfacecompany.co.za); on
 * Netlify it falls back to the site's primary URL (see next.config.ts).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** Turns a site path (/images/x.jpg) into a full URL; full URLs pass through. */
export const absoluteUrl = (pathOrUrl: string) => new URL(pathOrUrl, `${siteUrl}/`).toString();

/** Fallback image for link previews. */
export const defaultShareImage = {
  url: "/images/hero-image-flooring.jpg",
  width: 1536,
  height: 1024,
  alt: "Seamless resin floor installed by Surface Company",
};

export const logoPath = "/images/logos/surface-company/surface-company-emblem.png";

type PageSeo = {
  /** Shown in the browser tab and search results ("… | Company name" is added). */
  title: string;
  description: string;
  /** Route path, e.g. "/services". */
  path: string;
  /** Social preview image; defaults to the hero photo. */
  image?: string;
  imageAlt?: string;
  /** Use the title as-is, without the company name suffix. */
  absoluteTitle?: boolean;
};

/** Full metadata for a public page: title, description, canonical and social previews. */
export async function pageMetadata(seo: PageSeo): Promise<Metadata> {
  const { site } = await getSiteContent();
  const fullTitle = seo.absoluteTitle ? seo.title : `${seo.title} | ${site.name}`;
  const images = seo.image
    ? [{ url: seo.image, alt: seo.imageAlt || seo.title }]
    : [defaultShareImage];

  return {
    title: seo.absoluteTitle ? { absolute: seo.title } : seo.title,
    description: seo.description,
    alternates: { canonical: seo.path },
    openGraph: {
      type: "website",
      locale: "en_ZA",
      siteName: site.name,
      url: seo.path,
      title: fullTitle,
      description: seo.description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: seo.description,
      images: images.map((i) => i.url),
    },
  };
}

/** Serialises structured data for a <script type="application/ld+json"> tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
