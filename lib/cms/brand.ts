/**
 * Brand and stationery documents, shown to admins at /admin/brand.
 * The HTML files live in content/brand/ (outside public/, so they are only
 * served to signed-in admins). To update one, replace its file and redeploy.
 */
export type BrandDoc = {
  slug: string;
  file: string;
  title: string;
  description: string;
};

export const brandDocs: BrandDoc[] = [
  {
    slug: "brand-kit",
    file: "brand-kit.html",
    title: "Brand kit",
    description:
      "Logo and its variants, clear space and minimum sizes, colour palette (hex, RGB, CMYK), typography, tile pattern, and business card, van and site sign mock-ups.",
  },
  {
    slug: "stationery",
    file: "stationery.html",
    title: "Corporate stationery",
    description:
      "A4 letterhead, tax invoice and quotation, business cards with a print-ready file, email signatures, and HTML email templates for quotes, invoices, bookings and general letters.",
  },
];

export function getBrandDoc(slug: string): BrandDoc | undefined {
  return brandDocs.find((d) => d.slug === slug);
}
