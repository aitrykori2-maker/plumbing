import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/lib/calculators";
import {
  getActiveNiches,
  getCityScrapedAt,
  getIndexableCities,
  getNicheStats,
  getStates,
  getTopMoneyCities,
} from "@/lib/data";
import { CITY_MONEY_SERVICES, SYMPTOM_GUIDES } from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const stats = getNicheStats("plumbing");
  const dataDate = new Date(stats.updatedAt);
  const editorialDate = new Date("2026-12-09T00:00:00Z");

  const niches = getActiveNiches();
  const states = getStates();

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: dataDate, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/plumbing/services/`, lastModified: editorialDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/calculators/`, lastModified: editorialDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/reports/us-plumbing-industry-2026/`, lastModified: dataDate, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE.url}/about/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE.url}/contact/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE.url}/methodology/`, lastModified: editorialDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/editorial-policy/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE.url}/privacy-policy/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE.url}/terms-of-service/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE.url}/disclaimer/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE.url}/cookie-policy/`, lastModified: editorialDate, changeFrequency: "yearly", priority: 0.4 },
  ];

  for (const calc of CALCULATORS) {
    entries.push({
      url: `${SITE.url}/calculators/${calc.slug}/`,
      lastModified: editorialDate,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const guide of SYMPTOM_GUIDES) {
    entries.push({
      url: `${SITE.url}/plumbing/services/${guide.slug}/`,
      lastModified: editorialDate,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const niche of niches) {
    entries.push({
      url: `${SITE.url}/${niche.slug}/`,
      lastModified: dataDate,
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const state of states) {
      entries.push({
        url: `${SITE.url}/${niche.slug}/${state.stateSlug}/`,
        lastModified: dataDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    // All strictly verified city pages with real per-city scrapedAt lastmod
    const indexableCities = getIndexableCities(niche.slug);
    for (const city of indexableCities) {
      const cityMod = getCityScrapedAt(niche.slug, city.stateCode, city.slug);
      entries.push({
        url: `${SITE.url}/${niche.slug}/${city.stateSlug}/${city.slug}/`,
        lastModified: cityMod ? new Date(cityMod) : dataDate,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    // Layer 3: Top 300 US Cities x 6 High-Value Plumbing Services
    if (niche.slug === "plumbing") {
      const moneyCities = getTopMoneyCities(300, "plumbing");
      for (const city of moneyCities) {
        const cityMod = getCityScrapedAt(niche.slug, city.stateCode, city.slug);
        for (const service of CITY_MONEY_SERVICES) {
          entries.push({
            url: `${SITE.url}/plumbing/${city.stateSlug}/${city.slug}/${service.slug}/`,
            lastModified: cityMod ? new Date(cityMod) : dataDate,
            changeFrequency: "monthly",
            priority: 0.8,
          });
        }
      }
    }
  }

  return entries;
}
