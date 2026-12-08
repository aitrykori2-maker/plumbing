// Central brand, entity & deployment config — unified across titles, logo, JSON-LD & footer.
export const CURRENT_YEAR = new Date().getFullYear();

export const SITE = {
  name: "PlumbingCompanies",
  tld: ".online",
  fullName: "PlumbingCompanies.online",
  tagline: "Compare local plumbing companies across the United States",
  description:
    "Compare verified local plumbing companies across 2,168 US cities. Direct phone numbers, websites, emails, state licensing lookups, 25 repair guides, and 8 free plumbing calculators.",
  contactEmail: "hello@plumbingcompanies.online",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://plumbingcompanies.online").replace(/\/$/, ""),
};

// Minimum strictly in-city plumbing companies required for a city page to be built & indexed
export const MIN_INDEXABLE_LISTINGS = 3;

export const NICHE_SCHEMA_TYPE: Record<string, string> = {
  plumbing: "Plumber",
};
