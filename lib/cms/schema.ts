/**
 * Describes every editable content type. The admin forms, the server-side
 * validation and the save logic are all driven from this one list, so adding
 * a field means: add the column in a migration, add it here, then use it in
 * lib/cms/content.ts.
 */

export const SURFACES = [
  "epoxy",
  "pu",
  "concrete",
  "sealed",
  "metallic",
  "terrazzo",
  "repair",
  "reseal",
] as const;

export type FieldType =
  | "text"
  | "textarea"
  | "email"
  | "tags"
  | "surface"
  | "image"
  | "rating"
  | "toggle"
  | "readonly";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
};

export type Collection = {
  /** Used in the admin URL: /admin/<key> */
  key: string;
  table: string;
  label: string;
  /** Name of one item, e.g. "Add service". */
  itemLabel?: string;
  description: string;
  fields: Field[];
  /** Field shown as the heading of each item in the list. */
  titleField: string;
  /** A single row (id = 1) edited as one form. */
  singleton?: boolean;
  /** Rows can be edited but not added, removed or reordered. */
  fixed?: boolean;
  /** Boolean field that, when false, marks the item "Hidden" in the list. */
  visibleField?: string;
};

export const collections: Collection[] = [
  {
    key: "settings",
    table: "site_settings",
    label: "Business details",
    description: "Company name, tagline and contact details used across the site.",
    titleField: "name",
    singleton: true,
    fields: [
      { name: "name", label: "Company name", type: "text", required: true },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone", type: "text", help: "As it should be shown, e.g. +27 11 000 0000" },
      {
        name: "whatsapp",
        label: "WhatsApp number",
        type: "text",
        help: "International format, digits only: no +, spaces or leading 0 (e.g. 27821234567).",
      },
    ],
  },
  {
    key: "sections",
    table: "site_sections",
    label: "Page sections",
    description:
      "Show or hide whole sections of the website, e.g. hide Testimonials until you have real ones.",
    titleField: "label",
    fixed: true,
    visibleField: "visible",
    fields: [
      { name: "label", label: "Section", type: "readonly" },
      { name: "location", label: "Appears on", type: "readonly" },
      {
        name: "visible",
        label: "Show this section on the website",
        type: "toggle",
        help: "When unticked, the section is hidden on every page it appears on. Its content is kept.",
      },
    ],
  },
  {
    key: "pages",
    table: "page_headers",
    label: "Page headers",
    description: "The banner at the top of the About, Services, Industries and Contact pages.",
    titleField: "eyebrow",
    fixed: true,
    fields: [
      { name: "slug", label: "Page", type: "readonly" },
      { name: "eyebrow", label: "Breadcrumb label", type: "text", required: true },
      { name: "title", label: "Heading", type: "text", required: true },
      { name: "intro", label: "Intro", type: "textarea" },
      { name: "image", label: "Image", type: "image", help: "Leave empty to show a generated surface texture." },
      { name: "image_alt", label: "Image description (alt text)", type: "text" },
      { name: "surface", label: "Fallback texture", type: "surface" },
    ],
  },
  {
    key: "services",
    itemLabel: "service",
    table: "services",
    label: "Services",
    description: "The services showcase and the service list in the quote form.",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "tags", label: "Tags", type: "tags", help: "Separate with commas." },
      { name: "image", label: "Image", type: "image", help: "Leave empty to show a generated surface texture." },
      { name: "surface", label: "Fallback texture", type: "surface" },
    ],
  },
  {
    key: "projects",
    itemLabel: "project",
    table: "projects",
    label: "Projects",
    description: "Before-and-after project showcase.",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "service", label: "Service", type: "text" },
      { name: "location", label: "Location", type: "text" },
      { name: "before_image", label: "Before image", type: "image", required: true },
      { name: "after_image", label: "After image", type: "image", required: true },
      {
        name: "alt",
        label: "Image description (alt text)",
        type: "text",
        help: 'Describe the space, e.g. "Hallway floor". "before"/"after" is added automatically.',
      },
    ],
  },
  {
    key: "testimonials",
    itemLabel: "testimonial",
    table: "testimonials",
    label: "Testimonials",
    description: "Client feedback carousel.",
    titleField: "name",
    fields: [
      { name: "name", label: "Client name", type: "text", required: true },
      { name: "role", label: "Role", type: "text" },
      { name: "company", label: "Company", type: "text" },
      { name: "content", label: "Quote", type: "textarea", required: true },
      { name: "rating", label: "Rating", type: "rating" },
      { name: "avatar", label: "Photo", type: "image", help: "Optional. Leave empty to show the name's initial." },
    ],
  },
  {
    key: "faqs",
    itemLabel: "FAQ",
    table: "faqs",
    label: "FAQs",
    description: "Questions and answers on the About and Contact pages.",
    titleField: "question",
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
    ],
  },
  {
    key: "industries",
    itemLabel: "industry",
    table: "industries",
    label: "Industries",
    description: "Sectors listed in the Industries section.",
    titleField: "name",
    fields: [{ name: "name", label: "Industry", type: "text", required: true }],
  },
  {
    key: "process",
    itemLabel: "step",
    table: "process_steps",
    label: "Process steps",
    description: 'The "From Preparation to Final Finish" timeline.',
    titleField: "title",
    fields: [
      { name: "step", label: "Step label", type: "text", required: true, help: 'e.g. "Step 01"' },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "text", label: "Text", type: "textarea" },
      { name: "image", label: "Image", type: "image", help: "Leave empty to show a generated surface texture." },
      { name: "image_alt", label: "Image description (alt text)", type: "text" },
      { name: "surface", label: "Fallback texture", type: "surface" },
    ],
  },
  {
    key: "values",
    itemLabel: "value",
    table: "company_values",
    label: "Values",
    description: "The values marquee and values grid on the About page.",
    titleField: "title",
    fields: [
      { name: "title", label: "Value", type: "text", required: true },
      { name: "detail", label: "Detail", type: "textarea" },
    ],
  },
  {
    key: "socials",
    itemLabel: "link",
    table: "social_links",
    label: "Social links",
    description: "Links in the footer.",
    titleField: "label",
    fields: [
      {
        name: "label",
        label: "Network",
        type: "text",
        required: true,
        help: "Facebook, Instagram and LinkedIn get their own icon.",
      },
      { name: "href", label: "URL", type: "text", required: true },
    ],
  },
];

export function getCollection(key: string): Collection | undefined {
  return collections.find((c) => c.key === key);
}
