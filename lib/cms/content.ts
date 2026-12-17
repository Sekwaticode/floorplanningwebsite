import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { SurfaceVariant } from "@/components/SurfaceSwatch";
import * as defaults from "@/lib/content";
import { site as defaultSite } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/server";
import { SURFACES } from "./schema";

/** Cache tag for all CMS content. Saving in the admin expires it. */
export const CMS_TAG = "cms";

export type SiteSettings = typeof defaultSite;
export type SiteContent = {
  site: SiteSettings;
  pageHeaders: typeof defaults.pageHeaders;
  services: typeof defaults.services;
  values: string[];
  valueDetails: Record<string, string>;
  industries: string[];
  processSteps: typeof defaults.processSteps;
  faqs: typeof defaults.faqs;
  testimonials: typeof defaults.testimonials;
  projects: typeof defaults.projects;
  /** Which whole sections are shown. Set in the admin under Page sections. */
  sections: Record<defaults.SectionKey, boolean>;
};

type Row = Record<string, unknown>;

const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback);
const optional = (v: unknown) => (typeof v === "string" && v.trim() ? v : undefined);
const surface = (v: unknown): SurfaceVariant =>
  SURFACES.includes(v as SurfaceVariant) ? (v as SurfaceVariant) : "epoxy";

const builtInContent: SiteContent = {
  site: defaultSite,
  pageHeaders: defaults.pageHeaders,
  services: defaults.services,
  values: defaults.values,
  valueDetails: defaults.valueDetails,
  industries: defaults.industries,
  processSteps: defaults.processSteps,
  faqs: defaults.faqs,
  testimonials: defaults.testimonials,
  projects: defaults.projects,
  sections: defaults.sections,
};

/**
 * All website content, cached and shared by every page. Expired on demand
 * when an admin saves (see app/admin/actions.ts), and refreshed hourly in
 * case rows are edited directly in the Supabase dashboard.
 *
 * Falls back to the built-in content in lib/content.ts when Supabase is not
 * configured, and per table if a query fails.
 */
export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CMS_TAG);

  if (!isSupabaseConfigured) {
    cacheLife("max");
    return builtInContent;
  }

  const supabase = createPublicClient();
  let failed = false;

  const load = async (table: string): Promise<Row[] | null> => {
    const query =
      table === "site_settings"
        ? supabase.from(table).select("*").eq("id", 1)
        : supabase.from(table).select("*").order("sort_order").order("id");
    const { data, error } = await query;
    if (error) {
      failed = true;
      console.error(`[cms] Could not load "${table}": ${error.message}`);
      return null;
    }
    return data as Row[];
  };

  const [settings, socials, pages, services, values, industries, steps, faqs, testimonials, projects, sectionRows] =
    await Promise.all(
      [
        "site_settings",
        "social_links",
        "page_headers",
        "services",
        "company_values",
        "industries",
        "process_steps",
        "faqs",
        "testimonials",
        "projects",
        "site_sections",
      ].map(load)
    );

  // Serve stale-but-safe content for a few minutes only, then retry.
  if (failed) cacheLife("minutes");
  else cacheLife("hours");

  const s = settings?.[0];
  const site: SiteSettings = {
    name: str(s?.name, defaultSite.name),
    tagline: str(s?.tagline, defaultSite.tagline),
    email: str(s?.email, defaultSite.email),
    phone: str(s?.phone, defaultSite.phone),
    whatsapp: str(s?.whatsapp, defaultSite.whatsapp),
    socials: socials
      ? socials.map((r) => ({ label: str(r.label), href: str(r.href) }))
      : defaultSite.socials,
  };

  // Sections missing from the table keep their built-in default.
  const sections = { ...defaults.sections };
  for (const r of sectionRows ?? []) {
    const key = str(r.key) as defaults.SectionKey;
    if (key in sections) sections[key] = r.visible !== false;
  }

  const pageHeaders = { ...defaults.pageHeaders };
  for (const r of pages ?? []) {
    const slug = str(r.slug) as defaults.PageSlug;
    if (!(slug in pageHeaders)) continue;
    pageHeaders[slug] = {
      eyebrow: str(r.eyebrow),
      title: str(r.title),
      intro: str(r.intro),
      surface: surface(r.surface),
      image: optional(r.image),
      imageAlt: str(r.image_alt),
    };
  }

  return {
    site,
    pageHeaders,
    services: services
      ? services.map((r) => ({
          title: str(r.title),
          description: str(r.description),
          tags: Array.isArray(r.tags) ? r.tags.map(String) : [],
          surface: surface(r.surface),
          image: optional(r.image),
        }))
      : defaults.services,
    values: values ? values.map((r) => str(r.title)) : defaults.values,
    valueDetails: values
      ? Object.fromEntries(values.map((r) => [str(r.title), str(r.detail)]))
      : defaults.valueDetails,
    industries: industries ? industries.map((r) => str(r.name)) : defaults.industries,
    processSteps: steps
      ? steps.map((r) => ({
          step: str(r.step),
          title: str(r.title),
          text: str(r.text),
          surface: surface(r.surface),
          image: optional(r.image),
          imageAlt: str(r.image_alt),
        }))
      : defaults.processSteps,
    faqs: faqs
      ? faqs.map((r) => ({ question: str(r.question), answer: str(r.answer) }))
      : defaults.faqs,
    testimonials: testimonials
      ? testimonials.map((r) => ({
          id: Number(r.id),
          name: str(r.name),
          role: str(r.role),
          company: str(r.company),
          content: str(r.content),
          rating: Number(r.rating) || 5,
          avatar: optional(r.avatar),
        }))
      : defaults.testimonials,
    projects: projects
      ? projects.map((r) => ({
          title: str(r.title),
          description: str(r.description),
          service: str(r.service),
          location: str(r.location),
          before: str(r.before_image),
          after: str(r.after_image),
          alt: str(r.alt),
        }))
      : defaults.projects,
    sections,
  };
}
