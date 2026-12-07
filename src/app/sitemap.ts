import type { MetadataRoute } from "next";
import {
  getActiveNiches,
  getIndexableCities,
  getStates,
  getTopMoneyCities,
} from "@/lib/data";
import { CALCULATORS } from "@/lib/calculators";
import { CITY_MONEY_SERVICES, SYMPTOM_GUIDES } from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const niches = getActiveNiches();
  const states = getStates();

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/plumbing/services/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/calculators/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/methodology/`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  // 8 Interactive Plumbing Calculators
  for (const calc of CALCULATORS) {
    entries.push({
      url: `${SITE.url}/calculators/${calc.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  // 25 National Symptom & Problem Pillar Pages
  for (const guide of SYMPTOM_GUIDES) {
    entries.push({
      url: `${SITE.url}/plumbing/services/${guide.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const niche of niches) {
    entries.push({
      url: `${SITE.url}/${niche.slug}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const state of states) {
      entries.push({
        url: `${SITE.url}/${niche.slug}/${state.stateSlug}/`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    // All 2,216 verified indexable city pages (>= 3 strictly local plumbers)
    const indexableCities = getIndexableCities(niche.slug);
    for (const city of indexableCities) {
      entries.push({
        url: `${SITE.url}/${niche.slug}/${city.stateSlug}/${city.slug}/`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    // Layer 3: Top 300 US Cities x 6 High-Value Plumbing Services (1,800 money pages)
    if (niche.slug === "plumbing") {
      const moneyCities = getTopMoneyCities(300, "plumbing");
      for (const city of moneyCities) {
        for (const service of CITY_MONEY_SERVICES) {
          entries.push({
            url: `${SITE.url}/plumbing/${city.stateSlug}/${city.slug}/${service.slug}/`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.8,
          });
        }
      }
    }
  }

  return entries;
}
