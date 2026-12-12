import type { NextConfig } from "next";

// Allow next/image to optimise images uploaded through the admin (Supabase Storage).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseHost = supabaseUrl ? new URL(supabaseUrl) : null;

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    // Public address for canonical links, the sitemap and social previews.
    // Falls back to Netlify's primary site URL (the URL build variable).
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "",
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Brand documents are read from disk at request time; ship them with the server.
  outputFileTracingIncludes: {
    "/admin/brand/[doc]": ["./content/brand/**"],
  },
  images: {
    remotePatterns: supabaseHost
      ? [
          {
            protocol: supabaseHost.protocol.replace(":", "") as "http" | "https",
            hostname: supabaseHost.hostname,
            port: supabaseHost.port,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
