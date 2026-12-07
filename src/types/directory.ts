export interface Niche {
  slug: string;
  name: string;
  pluralName: string;
  singularName: string;
  description: string;
  active: boolean;
}

export interface City {
  id: number;
  rank: number; // Population rank (1..2900)
  city: string;
  slug: string; // e.g. "new-york"
  state: string; // e.g. "New York"
  stateSlug: string; // e.g. "new-york"
  stateCode: string; // e.g. "NY"
  county: string;
  population: number;
  lat: number;
  lon: number;
  timezone?: string;
}

export interface BusinessListing {
  rank: number; // 1 = Best ranked, 2, 3... up to 50
  id: string;
  name: string;
  niche: string;
  citySlug: string;
  stateCode: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  rating: number | null; // 0..5 if available
  reviewCount: number; // 0 if unavailable
  score: number; // Composite ranking score used for best-to-least sorting
  openingHours: string | null;
  lat: number | null;
  lon: number | null;
  categories: string[];
  source: string; // e.g. "openstreetmap", "yelp-public", "website-enriched"
  sourceUrl: string | null;
  scrapedAt: string;
}

export interface CityListingsFile {
  niche: string;
  city: City;
  totalBusinesses: number;
  scrapedAt: string;
  rankingMethod: string;
  businesses: BusinessListing[];
}

export interface NicheScrapeIndex {
  niche: string;
  updatedAt: string;
  totalCitiesScraped: number;
  totalBusinesses: number;
  uniqueBusinesses?: number;
  cities: Record<
    string,
    {
      stateCode: string;
      citySlug: string;
      cityName: string;
      stateName: string;
      count: number;
      withPhone: number;
      withEmail: number;
      withWebsite: number;
      scrapedAt: string;
    }
  >;
}
