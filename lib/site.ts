// Business details used across the site.
// Built-in defaults: once Supabase is set up, edit these at /admin (Business
// details, Social links). Every value marked PLACEHOLDER must be replaced.
export const site = {
  name: "Surface Company", // PLACEHOLDER: company name
  tagline: "Specialist Flooring & Surface Solutions",
  email: "info@example.com", // PLACEHOLDER
  phone: "+27 00 000 0000", // PLACEHOLDER
  /** WhatsApp number in international format, digits only (no +, spaces or leading 0). */
  whatsapp: "27000000000", // PLACEHOLDER
  socials: [
    { label: "Facebook", href: "#todo-facebook-url" }, // PLACEHOLDER
    { label: "LinkedIn", href: "#todo-linkedin-url" }, // PLACEHOLDER
    { label: "Instagram", href: "#todo-instagram-url" }, // PLACEHOLDER
  ],
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];
