import type { FaqItem } from "@/lib/service-guide-faqs";
import { fmt } from "@/lib/format";
import { SITE } from "@/lib/site";

export function getHomepageFaqs(cityCount: number, businessCount: number): FaqItem[] {
  return [
    {
      q: "How much do residential plumbing companies charge across the United States in 2026?",
      a: "Licensed US plumbing companies typically bill $80 to $195 per hour depending on region (averaging $80–$145/hr across the South and Midwest, and $110–$195/hr in coastal California, NYC, Seattle, and Boston). Rather than hourly billing, most established residential shops now quote upfront flat-rate prices per job: roughly $125–$350 for drain clearing, $175–$475 for toilet or valve repairs, $1,400–$2,800 for a 50-gallon water heater swap, and $150–$550+ for 24/7 emergency call-outs.",
    },
    {
      q: "How do I verify that a local plumbing company is legitimately licensed and insured?",
      a: "Never rely solely on a logo or 'licensed & insured' badge on a van. Ask for the company's active Master Plumber or Plumbing Contractor license number and check it directly through your state licensing board (such as Texas TSBPE, California CSLB, Florida DBPR, or Washington L&I) — or your city/county board in local-licensing states like New York, Missouri, Kansas, and Pennsylvania. Every state page on PlumbingCompanies.online links directly to the official lookup portal.",
    },
    {
      q: "What makes PlumbingCompanies.online different from pay-to-rank lead directories?",
      a: `We verify ${fmt(businessCount)} plumbing companies across ${fmt(cityCount)} US cities using strict exact-city matching, plumbing-only category filtering, and multi-key phone/address deduplication. We never pad small towns with out-of-county chains, never mix in non-plumbing businesses, and show direct company phone numbers, addresses, websites, and map locations openly so you can compare local pros side by side.`,
    },
    {
      q: "When should I pay for a 24/7 emergency plumber vs. waiting for normal business hours?",
      a: "Call an emergency plumber right away if you have an active burst pipe you cannot isolate, sewage backing up into tubs or basement floor drains, a rusted tank leaking rapidly, or complete loss of water in freezing temperatures. (If you smell natural gas, evacuate immediately and call 911 and your gas utility first.) If closing a single sink or toilet shutoff valve stops the leak completely and another bathroom works, waiting until weekday morning saves $75–$200 in after-hours dispatch fees.",
    },
    {
      q: "Should I pick a plumbing company advertising 'free estimates' or one charging a diagnostic fee?",
      a: "Both models can be fair — focus on total written scope, not just the trip fee. Many reputable plumbing shops charge a $49–$99 diagnostic fee so a licensed technician can properly inspect pressure, valves, or drains and waive 100% of that fee when you approve the repair. Companies promising '$0 free estimates' frequently bake drive and diagnostic costs into higher flat-rate repair tiers.",
    },
    {
      q: `Is ${SITE.fullName} a plumbing contractor or a directory and referral service?`,
      a: `${SITE.fullName} is an independent online plumbing directory and lead-matching referral service — not a plumbing company. You can either call any listed local plumbing company directly from our city pages, or dial our 24/7 dispatch line to be matched with an available independent licensed plumber serving your area.`,
    },
  ];
}

export function getDirectoryHubFaqs(cityCount: number, businessCount: number): FaqItem[] {
  return [
    {
      q: `Why does the ${SITE.fullName} US directory cover ${fmt(cityCount)} cities instead of every tiny ZIP code?`,
      a: `To protect homeowners from empty pages and out-of-area spam, we only publish a city directory page when at least 3 verified, strictly local plumbing businesses are physically located inside that exact city and state. Every one of our ${fmt(cityCount)} city pages contains real local companies — totaling ${fmt(businessCount)} unique US plumbing businesses.`,
    },
    {
      q: "How do I jump straight to the closest plumbing directory page from my phone?",
      a: "Tap the 'Near Me' button inside the search bar at the top of this page (or type your city name and state). Using your browser's approximate coordinates, Near Me instantly routes you to the closest verified US city directory with local phone numbers, service filters, and a live map view.",
    },
    {
      q: "Can I filter a city's plumbing companies by emergency, drain cleaning, water heaters, or map location?",
      a: "Yes. Every city page includes instant search by company name or ZIP code, service chips (24/7 & Emergency, Drain & Rooter, Water Heater, Sewer, Leak & Pipe), a List/Map toggle showing exact street pins, and a side-by-side Compare tool for evaluating up to 3 plumbing companies together.",
    },
    {
      q: "How often is business contact information checked, and how can I fix an outdated listing?",
      a: "Our directory refreshes data from Overture Maps Foundation and OpenStreetMap contributors and applies automated filtering to remove non-plumbing trades and duplicate phone numbers. If you spot a closed shop, wrong phone number, or want to add a licensed local plumbing company, click 'Report incorrect info' on any listing card or use our Contact page.",
    },
    {
      q: "Why do some US states require checking a county or city board instead of a state website?",
      a: "While roughly 40+ states issue statewide Master or Contractor plumbing licenses, states including New York, Missouri, Kansas, Nebraska, Wyoming, and parts of Ohio and Pennsylvania license residential plumbers at the municipal or county level. Click any state below to see its exact local licensing authority and official lookup instructions.",
    },
  ];
}

export const SERVICES_HUB_FAQS: FaqItem[] = [
  {
    q: "How can I quickly tell whether a plumbing issue is a DIY fix or needs a licensed plumber?",
    a: "Simple surface tasks — plunging a single sink, replacing a rubber toilet flapper, unscrewing a clogged faucet aerator, or disconnecting a garden hose — are usually safe DIY fixes. Anything involving pressurized water lines behind walls/slabs, natural gas or propane piping, water-heater flue venting, electrical 240V elements, or main sewer backups should go straight to a licensed plumber to prevent flooding, carbon monoxide risks, or code violations.",
  },
  {
    q: "Why do plumbing repair guides show wide price ranges instead of one fixed dollar amount?",
    a: "Two homes with the exact same symptom can differ dramatically in labor and code requirements: a leaking 50-gallon water heater in an open garage might swap out cleanly for $1,500, whereas an attic unit requiring a new pan, thermal expansion tank, flue vent rework, and municipal permit can exceed $2,800. Regional labor rates also vary 40%–70% between states.",
  },
  {
    q: "What warranty should a licensed plumbing company provide on repairs vs. new equipment?",
    a: "Reputable residential plumbers typically provide a 30- to 90-day warranty on drain snaking (where roots or grease can return), a 1- to 2-year workmanship warranty on parts and repair installations, and pass through manufacturer warranties on new equipment (6–12 years on storage tanks, 12–15 years on tankless heat exchangers, 25–50 years on trenchless sewer liners).",
  },
  {
    q: "Which plumbing repairs should always come with a municipal permit and inspection?",
    a: "Routine maintenance like snaking drains, rebuilding toilets, or replacing faucet cartridges rarely needs permits. Water heater replacements, gas-line installations or repairs, whole-house PEX/copper repiping, main water or sewer line replacements, and new fixture rough-ins almost always require a local permit to keep insurance and home-sale disclosures clean.",
  },
  {
    q: "How should I prepare before a plumber arrives so the visit stays fast and affordable?",
    a: "Clear under-sink cabinets, utility closets, or basement access around the water heater and main cleanout before the technician arrives, jot down any water-heater error codes or model/serial numbers, know where your main shutoff valve is, and avoid pouring caustic liquid drain chemicals into standing clogs.",
  },
];

export const CALCULATORS_HUB_FAQS: FaqItem[] = [
  {
    q: "Are all 8 plumbing calculators free to use without creating an account?",
    a: "Yes — every business-owner pricing tool and homeowner sizing/cost estimator runs 100% client-side in your browser with instant updates, zero sign-up walls, and zero stored personal financial inputs.",
  },
  {
    q: "Can plumbing blogs, trade schools, or contractor websites embed these calculators for free?",
    a: "Yes. Every calculator page includes a ready-to-copy iframe embed snippet and shareable link at the bottom of the tool. Trade publications, plumbing contractors, and home-improvement publishers may embed any calculator free of charge with credit to PlumbingCompanies.online.",
  },
  {
    q: "How accurate are the homeowner repair and repipe cost calculators for my specific city?",
    a: "Our homeowner cost estimators use 2026 national baseline ranges adjusted for job complexity, pipe material, and Standard vs. 24/7 Emergency urgency. Because actual local labor ranges from $75/hr in lower-cost Southern/Midwest markets up to $195/hr in major coastal metros, pair your estimate with our state hourly benchmarks and 2–3 written local quotes.",
  },
  {
    q: "Do the Drain Pipe Slope and Tankless Sizing calculators follow IPC and UPC code standards?",
    a: "Yes. The Drain Pipe Slope calculator follows IPC Table 704.1 and UPC Section 708.1 minimums (1/4\" per foot for pipes 2-1/2\" and smaller; 1/8\" per foot for 3\" to 6\" lines), and the Tankless Sizing calculator factors in real regional incoming groundwater temperature rise (ΔT) and simultaneous fixture GPM flow rates.",
  },
  {
    q: "Which calculator should a new plumbing business owner start with to stop underpricing jobs?",
    a: "Start with the Plumber Hourly Rate & Break-Even Calculator to uncover your true hourly cost across realistic billable hours (not 2,080), then plug that billable rate into the Flat-Rate Pricing & Good/Better/Best Quote Calculator and verify gross profit targets in the Profit Margin vs. Markup Calculator.",
  },
];

export function getReportFaqs(cityCount: number, businessCount: number): FaqItem[] {
  return [
    {
      q: "Where does the data in the 2026 US Plumbing Industry Report come from?",
      a: `All figures are compiled directly from PlumbingCompanies.online's cleaned 2026 dataset of ${fmt(businessCount)} verified strictly local plumbing companies across ${fmt(cityCount)} US cities, built from open Overture Maps Places and OpenStreetMap business records after removing 5,900+ non-plumbing listings and merging 5,100+ duplicate phone/address records.`,
    },
    {
      q: "Why do mid-sized Sunbelt and regional hub cities often rank highest for plumbers per 100,000 residents?",
      a: "Regional commercial hubs and fast-growing Sunbelt/suburban metros frequently host plumbing fleets that serve an entire surrounding county or metro area while keeping their shop address inside the core city limits — boosting local business density per 100k residents compared to dense vertical cities like New York where high-rise apartments share centralized building risers.",
    },
    {
      q: "Why are state hourly plumber rate benchmarks expressed as a range rather than one flat number?",
      a: "Within a single state, metropolitan cost of living, municipal licensing rules, and job complexity create wide spreads — for example, New York City ($125–$215/hr) vs. Upstate New York ($95–$150/hr), or suburban flat-rate service menus vs. rural time-and-materials shops. Ranges reflect realistic licensed residential weekday rates in each state.",
    },
    {
      q: "Why do so many local plumbing companies publish a phone number but no email address?",
      a: "Plumbing is one of the highest-urgency local trades: homeowners facing a burst pipe or backed-up sewer want an immediate phone answer, not a 24-hour email exchange. Across our 2026 dataset, the vast majority of active plumbing shops maintain direct telephone dispatch while fewer publish public email addresses.",
    },
    {
      q: "May journalists, local news stations, or plumbing trade sites cite statistics from this report?",
      a: `Yes — reporters, bloggers, and trade associations may freely quote, chart, or reference any state or per-capita metric from this report with source attribution and a link to ${SITE.url}/reports/us-plumbing-industry-2026/.`,
    },
  ];
}
