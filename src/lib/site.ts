// Central brand + deployment config. Rename the brand or set your domain here.
export const SITE = {
  name: "PlumbRank",
  suffix: "USA",
  tagline: "Ranked local plumbers across 2,200+ US cities",
  description:
    "Find strictly local, top-ranked plumbing companies across 2,216 US cities. Compare verified phone numbers, emails, websites, 25 plumbing repair guides, and 8 free plumbing calculators.",
  // Set NEXT_PUBLIC_SITE_URL in Cloudflare Pages / Netlify env vars when connecting a custom domain.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://us-service-directory.pages.dev").replace(
    /\/$/,
    ""
  ),
};

// Minimum strictly in-city listings required for a city page to be indexed & included in sitemap.xml
export const MIN_INDEXABLE_LISTINGS = 3;

// schema.org type used for each niche's LocalBusiness JSON-LD
export const NICHE_SCHEMA_TYPE: Record<string, string> = {
  plumbing: "Plumber",
};
