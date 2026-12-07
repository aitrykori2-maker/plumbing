import type { BusinessListing } from "@/types/directory";

export interface ServicePillar {
  slug: string;
  name: string;
  shortDesc: string;
  items: string[];
}

export interface CityMoneyService {
  slug: string;
  name: string; // e.g. "Emergency Plumber"
  pluralName: string; // e.g. "Emergency Plumbers"
  serviceLabel: string; // e.g. "24/7 Emergency Plumbing"
  costRange: string;
  urgency: "Critical — 24/7" | "High Urgency" | "High-Ticket Service";
  heroSummary: string;
  keywords: string[]; // LeadSmart nano-keywords covered on this money page
  matchRegex: RegExp; // Used to boost truly specialized local companies in rankings
  relatedSymptomSlugs: string[];
}

export interface SymptomGuide {
  slug: string;
  group: string;
  title: string;
  h1: string;
  urgency: "Emergency" | "Urgent" | "Standard";
  costRange: string;
  moneyServiceSlug: string;
  queries: string[]; // All 5 exact LeadSmart buyer-intent queries
  summary: string;
  warningSigns: string[];
  whatToDoNow: string[];
  questionsToAsk: string[];
}

/* --------------------------------------------------------------------------
   14 CORE LEADSMART PLUMBING SERVICE PILLARS (All 202 CSV items)
-------------------------------------------------------------------------- */
export const PLUMBING_PILLARS: ServicePillar[] = [
  {
    slug: "emergency-plumbing",
    name: "Emergency Plumbing",
    shortDesc: "24-hour, same-day, weekend & holiday emergency response.",
    items: [
      "24-hour emergency plumber", "Same-day plumber", "Weekend plumber", "Holiday plumber",
      "After-hours plumber", "Burst pipe repair", "Emergency water shutoff",
      "Overflowing toilet repair", "Emergency sewer backup", "Emergency water heater repair",
      "Frozen pipe repair", "Sudden loss of water pressure", "No running water",
      "Emergency slab leak repair",
    ],
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    shortDesc: "Snaking, hydro jetting, descaling & stubborn clog clearing.",
    items: [
      "Kitchen sink drain cleaning", "Bathroom sink drain cleaning", "Shower drain cleaning",
      "Bathtub drain cleaning", "Basement floor drain cleaning", "Laundry drain cleaning",
      "Garage floor drain cleaning", "Outdoor drain cleaning", "Patio drain cleaning",
      "Commercial drain cleaning", "Main drain cleaning", "Grease-clogged drain cleaning",
      "Hair-clogged drain cleaning", "Recurring drain clogs", "Slow-draining sinks",
      "Gurgling drains", "Smelly drains", "Drain snaking", "Hydro jetting", "Drain descaling",
    ],
  },
  {
    slug: "water-heaters",
    name: "Water Heaters",
    shortDesc: "Gas, electric, tankless & heat pump repair, flushing and replacement.",
    items: [
      "Gas water heater repair", "Electric water heater repair", "Tankless water heater repair",
      "Hybrid water heater repair", "Heat pump water heater installation",
      "Water heater replacement", "Water heater installation", "Water heater maintenance",
      "Water heater flushing", "Water heater leaking from bottom", "Water heater leaking from top",
      "Water heater making popping noises", "Water heater making banging noises",
      "Water heater pilot light won't stay lit", "Water heater not heating",
      "Water heater running out of hot water", "Water heater thermostat replacement",
      "Water heater heating element replacement", "Water heater anode rod replacement",
      "Water heater pressure relief valve replacement", "Water heater expansion tank installation",
      "Tankless water heater descaling", "Tankless water heater error codes",
      "Water heater gas valve replacement", "Water heater sediment removal", "Rusty hot water",
      "Hot water smells like sulfur", "Water heater drain valve replacement",
      "Water heater relocation", "Hot water recirculation pump installation",
    ],
  },
  {
    slug: "sewer-lines",
    name: "Sewer Lines",
    shortDesc: "Camera inspections, trenchless lining, root removal & replacements.",
    items: [
      "Sewer line repair", "Sewer line replacement", "Trenchless sewer repair",
      "Sewer pipe lining", "Sewer pipe bursting", "Sewer camera inspection",
      "Sewer root removal", "Collapsed sewer pipe repair", "Cracked sewer pipe repair",
      "Sewer belly repair", "Sewer cleanout installation", "Sewer cleanout repair",
      "Sewer odor detection", "Sewer backup in basement", "Sewer backup in bathtub",
      "Sewer backup in shower", "Cast iron sewer pipe replacement", "Clay sewer pipe replacement",
      "Orangeburg sewer pipe replacement", "Sewer line excavation",
    ],
  },
  {
    slug: "leak-detection-and-repair",
    name: "Leak Detection & Repair",
    shortDesc: "Slab leaks, hidden wall/ceiling leaks & acoustic/thermal detection.",
    items: [
      "Hidden water leak detection", "Underground water leak detection", "Slab leak detection",
      "Slab leak repair", "Ceiling water leak repair", "Wall water leak repair",
      "Bathroom water leak detection", "Kitchen water leak detection",
      "Basement pipe leak repair", "Outdoor pipe leak repair", "Water meter leak detection",
      "Main water line leak repair", "Acoustic leak detection", "Thermal imaging leak detection",
      "Electronic leak detection", "High water bill leak investigation",
      "Copper pipe pinhole leak repair", "Leaking pipe joints", "Leaking shutoff valves",
    ],
  },
  {
    slug: "toilet-plumbing",
    name: "Toilet Plumbing",
    shortDesc: "Leaking bases, wax rings, flanges, running toilets & smart bidets.",
    items: [
      "Toilet installation", "Toilet replacement", "Toilet repair", "Constantly running toilet",
      "Toilet won't flush", "Weak toilet flush", "Toilet leaking at base", "Toilet tank leaking",
      "Toilet overflowing", "Toilet making noise", "Toilet bubbling", "Toilet wax ring replacement",
      "Toilet flange repair", "Toilet fill valve replacement", "Toilet flush valve replacement",
      "Toilet flapper replacement", "Toilet rocking or loose", "Wall-mounted toilet installation",
      "Smart toilet installation", "Bidet installation",
    ],
  },
  {
    slug: "faucets-and-fixtures",
    name: "Faucets & Fixtures",
    shortDesc: "Kitchen, bath, outdoor frost-free spigots, touchless & pot fillers.",
    items: [
      "Kitchen faucet repair", "Kitchen faucet replacement", "Bathroom faucet repair",
      "Bathroom faucet replacement", "Leaking faucet repair", "Outdoor faucet repair",
      "Outdoor faucet replacement", "Frost-free hose bib installation",
      "Touchless faucet installation", "Pot filler faucet installation",
      "Faucet cartridge replacement", "Faucet handle repair", "Faucet low water pressure",
      "Utility sink installation", "Laundry sink installation",
    ],
  },
  {
    slug: "shower-and-bathtub-plumbing",
    name: "Shower & Bathtub Plumbing",
    shortDesc: "Shower valves, cartridges, diverters, pressure & tub drains.",
    items: [
      "Shower valve replacement", "Shower cartridge replacement", "Shower diverter repair",
      "Showerhead installation", "Low shower water pressure", "Shower temperature fluctuation",
      "Shower leaking behind wall", "Shower drain leak repair", "Bathtub drain repair",
      "Bathtub faucet repair", "Bathtub overflow drain repair", "Freestanding bathtub plumbing",
      "Walk-in bathtub plumbing", "Rainfall shower installation",
      "Thermostatic shower valve installation",
    ],
  },
  {
    slug: "garbage-disposals",
    name: "Garbage Disposals",
    shortDesc: "Jammed, humming, leaking & replacement disposal installations.",
    items: [
      "Garbage disposal repair", "Garbage disposal replacement", "Garbage disposal installation",
      "Garbage disposal humming", "Garbage disposal jammed", "Garbage disposal leaking",
      "Garbage disposal won't turn on", "Garbage disposal drain clog",
      "Garbage disposal smells bad", "Garbage disposal removal",
    ],
  },
  {
    slug: "water-lines-and-repiping",
    name: "Water Lines & Repiping",
    shortDesc: "Whole-house PEX/copper repiping, main lines & pressure regulators.",
    items: [
      "Whole-house repiping", "Copper pipe replacement", "PEX repiping",
      "Galvanized pipe replacement", "Polybutylene pipe replacement",
      "Lead water pipe replacement", "Main water line replacement", "Main water line installation",
      "Trenchless water line replacement", "Water service line repair",
      "Water pressure regulator replacement", "High water pressure repair",
      "Low water pressure repair", "Water hammer repair", "Noisy water pipe repair",
      "Pipe insulation installation", "Corroded pipe replacement",
      "Water shutoff valve installation", "Water manifold replacement",
    ],
  },
  {
    slug: "sump-pumps-and-basement",
    name: "Sump Pumps & Basement Plumbing",
    shortDesc: "Sewage ejector pumps, basement bathrooms & backwater valves.",
    items: [
      "Sewage ejector pump repair", "Sewage ejector pump replacement",
      "Sewage ejector pump installation", "Basement bathroom plumbing",
      "Basement backwater valve installation",
    ],
  },
  {
    slug: "gas-line-plumbing",
    name: "Gas Line Plumbing",
    shortDesc: "Gas leak detection, stove/dryer/grill lines & generator hookups.",
    items: [
      "Gas line installation", "Gas line repair", "Gas line replacement", "Gas leak detection",
      "Gas stove line installation", "Gas dryer line installation",
      "Outdoor grill gas line installation", "Gas fireplace line installation",
      "Pool heater gas line installation", "Generator gas line installation",
    ],
  },
  {
    slug: "commercial-plumbing",
    name: "Commercial Plumbing",
    shortDesc: "Grease traps, commercial backflow testing, hydro jetting & multi-unit.",
    items: [
      "Restaurant plumbing repair", "Restaurant grease trap cleaning",
      "Restaurant grease trap installation", "Commercial toilet repair",
      "Commercial water heater repair", "Commercial hydro jetting",
      "Commercial sewer line repair", "Office building plumbing", "Apartment building plumbing",
      "Hotel plumbing repair", "Retail store plumbing", "Warehouse plumbing",
      "Commercial backflow testing", "Commercial backflow repair", "Commercial floor drain repair",
    ],
  },
  {
    slug: "specialty-plumbing",
    name: "Specialty Plumbing",
    shortDesc: "Mobile home plumbing & vent stack repairs.",
    items: ["Mobile home plumbing repair", "Plumbing vent repair"],
  },
];

/* --------------------------------------------------------------------------
   TOP 6 HIGH-VALUE CITY x NANO-NICHE MONEY VERTICALS (Layer 3)
-------------------------------------------------------------------------- */
export const CITY_MONEY_SERVICES: CityMoneyService[] = [
  {
    slug: "emergency-plumber",
    name: "Emergency Plumber",
    pluralName: "Emergency Plumbers",
    serviceLabel: "24/7 Emergency Plumbing",
    costRange: "$150 – $550+",
    urgency: "Critical — 24/7",
    heroSummary:
      "Fast 24-hour, same-day, weekend and holiday dispatch for burst pipes, overflowing toilets, sudden water loss, frozen pipes and emergency shutoffs.",
    keywords: [
      "24-hour emergency plumber",
      "Same-day plumber",
      "Burst pipe repair",
      "Emergency water shutoff",
      "Overflowing toilet repair",
      "Emergency sewer backup",
      "Frozen pipe repair",
      "Emergency slab leak repair",
    ],
    matchRegex: /\b(24|emergency|rapid|express|rescue|fast|instant|all[- ]?hours|same[- ]?day)\b/i,
    relatedSymptomSlugs: [
      "water-heater-leak-assessment",
      "slab-leak-detection-and-repair",
      "sewer-camera-inspections-for-recurring-backups",
      "toilet-base-leaks-and-flange-repairs",
    ],
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    pluralName: "Drain Cleaning Companies",
    serviceLabel: "Drain Cleaning & Hydro Jetting",
    costRange: "$125 – $450",
    urgency: "High Urgency",
    heroSummary:
      "Professional drain snaking, hydro jetting and drain descaling for clogged kitchen sinks, showers, tubs, basement floor drains and main lines.",
    keywords: [
      "Kitchen sink drain cleaning",
      "Shower & bathtub drain cleaning",
      "Main drain cleaning",
      "Hydro jetting",
      "Drain snaking",
      "Grease-clogged drain cleaning",
      "Recurring drain clogs",
      "Gurgling & smelly drains",
    ],
    matchRegex: /\b(drain|rooter|jet|clog|sewer|unclog|snake)\b/i,
    relatedSymptomSlugs: [
      "kitchen-drain-grease-blockages",
      "shower-and-bathtub-drain-clogs",
      "sewer-root-blockages",
      "sewer-camera-inspections-for-recurring-backups",
    ],
  },
  {
    slug: "water-heater-repair",
    name: "Water Heater Repair",
    pluralName: "Water Heater Repair Pros",
    serviceLabel: "Water Heater Repair & Replacement",
    costRange: "$200 – $2,800",
    urgency: "High Urgency",
    heroSummary:
      "Licensed repair, flushing, descaling and replacement for gas, electric, hybrid and tankless water heaters — including leaking tanks and no hot water.",
    keywords: [
      "Gas water heater repair",
      "Electric water heater repair",
      "Tankless water heater repair",
      "Water heater replacement",
      "Water heater leaking from bottom",
      "Water heater not heating",
      "Tankless descaling",
      "Hot water recirculation pump",
    ],
    matchRegex: /\b(water heater|tankless|heater|boiler|hot water)\b/i,
    relatedSymptomSlugs: [
      "water-heater-leak-assessment",
      "electric-water-heater-heating-failures",
      "tankless-water-heater-service-symptoms",
      "tankless-water-heater-installation-and-replacement",
    ],
  },
  {
    slug: "sewer-line-repair",
    name: "Sewer Line Repair",
    pluralName: "Sewer Line Repair Specialists",
    serviceLabel: "Sewer Repair, Lining & Root Removal",
    costRange: "$350 – $6,500+",
    urgency: "High-Ticket Service",
    heroSummary:
      "Sewer camera inspections, root removal, trenchless pipe lining, pipe bursting and cast-iron or clay sewer line replacement without destroying your yard.",
    keywords: [
      "Sewer line repair",
      "Trenchless sewer repair",
      "Sewer camera inspection",
      "Sewer root removal",
      "Sewer pipe lining",
      "Sewer pipe bursting",
      "Sewer backup in basement",
      "Cast iron & clay sewer replacement",
    ],
    matchRegex: /\b(sewer|rooter|trenchless|drain|septic|excavat)\b/i,
    relatedSymptomSlugs: [
      "trenchless-sewer-repair-choices",
      "sewer-camera-inspections-for-recurring-backups",
      "sewer-root-blockages",
      "basement-bathroom-sewage-ejector-pumps",
    ],
  },
  {
    slug: "leak-detection",
    name: "Leak Detection",
    pluralName: "Leak Detection Specialists",
    serviceLabel: "Slab & Hidden Water Leak Detection",
    costRange: "$200 – $1,800",
    urgency: "High Urgency",
    heroSummary:
      "Non-invasive acoustic, thermal and electronic leak detection for slab leaks, unexplained high water bills, copper pinhole leaks and hidden wall pipes.",
    keywords: [
      "Hidden water leak detection",
      "Slab leak detection & repair",
      "High water bill leak investigation",
      "Copper pipe pinhole leak repair",
      "Main water line leak repair",
      "Acoustic & thermal leak detection",
      "Wall & ceiling water leak repair",
    ],
    matchRegex: /\b(leak|slab|detect|repipe|copper|pipe)\b/i,
    relatedSymptomSlugs: [
      "slab-leak-detection-and-repair",
      "hidden-leaks-and-unexplained-water-bills",
      "copper-pinhole-leaks-and-pipe-deterioration",
      "main-water-service-line-replacement",
    ],
  },
  {
    slug: "gas-line-repair",
    name: "Gas Line Repair",
    pluralName: "Gas Line Plumbers",
    serviceLabel: "Gas Leak Detection & Gas Line Installation",
    costRange: "$250 – $1,500",
    urgency: "Critical — 24/7",
    heroSummary:
      "Certified gas line leak detection, pressure testing, repair and new gas hookups for stoves, dryers, outdoor grills, fireplaces, pool heaters and generators.",
    keywords: [
      "Gas leak detection",
      "Gas line repair & replacement",
      "Gas stove line installation",
      "Gas dryer line installation",
      "Outdoor grill gas line",
      "Generator gas line installation",
      "Gas fireplace line installation",
    ],
    matchRegex: /\b(gas|heating|hvac|mechanical|energy)\b/i,
    relatedSymptomSlugs: [
      "gas-lines-for-household-equipment",
      "pressure-regulators-and-noisy-pipes",
      "water-heater-leak-assessment",
    ],
  },
];

export function getCityMoneyService(slug: string): CityMoneyService | undefined {
  return CITY_MONEY_SERVICES.find((s) => s.slug === slug);
}

/** Re-ranks a city's strictly local plumbers by relevance to a specific nano-niche service. */
export function rankBusinessesForService(
  listings: BusinessListing[],
  service: CityMoneyService
): { businesses: BusinessListing[]; specialistCount: number } {
  let specialistCount = 0;
  const scored = listings.map((b) => {
    const haystack = `${b.name} ${b.categories.join(" ")} ${b.openingHours ?? ""}`;
    const isSpecialist =
      service.matchRegex.test(haystack) ||
      (service.slug === "emergency-plumber" && b.openingHours === "24/7");
    if (isSpecialist) specialistCount++;
    return {
      biz: b,
      boost: isSpecialist ? 25 : 0,
    };
  });

  scored.sort((a, b) => b.biz.score + b.boost - (a.biz.score + a.boost) || a.biz.rank - b.biz.rank);

  return {
    specialistCount,
    businesses: scored.map((s, idx) => ({ ...s.biz, rank: idx + 1 })),
  };
}

/* --------------------------------------------------------------------------
   ALL 25 LEADSMART SYMPTOM & PROBLEM PILLAR CLUSTERS (Layer 2 — 125 queries)
-------------------------------------------------------------------------- */
export const SYMPTOM_GUIDES: SymptomGuide[] = [
  {
    slug: "tankless-water-heater-installation-and-replacement",
    group: "Tankless Water Heater Installation & Replacement",
    title: "Tankless Water Heater Installation & Replacement Guide (2026)",
    h1: "Tankless Water Heater Installation & Replacement",
    urgency: "Standard",
    costRange: "$2,400 – $5,200",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "tankless water heater installer near me",
      "replace tank water heater with tankless",
      "who installs tankless water heaters",
      "tankless water heater installation cost",
      "tankless installation near me",
    ],
    summary:
      "Upgrading from a traditional storage tank to a gas or electric tankless water heater delivers endless hot water and lower energy bills, but requires proper gas-line sizing, venting or electrical capacity.",
    warningSigns: [
      "Existing storage tank is 10+ years old or rusting at the base",
      "Household routinely runs out of hot water during back-to-back showers",
      "Need to reclaim closet or garage floor space with a wall-mounted unit",
    ],
    whatToDoNow: [
      "Check whether your home has natural gas, propane, or a 200-amp electrical panel",
      "Measure peak simultaneous flow rate (e.g., two showers + dishwasher = ~5–7 GPM)",
      "Request an itemized quote covering venting, gas line upsizing and permit fees",
    ],
    questionsToAsk: [
      "Is my existing gas line or electrical panel sized for this GPM model?",
      "Are stainless-steel venting, condensate drain and isolation valves included?",
      "What manufacturer heat-exchanger warranty and labor warranty apply?",
    ],
  },
  {
    slug: "tankless-water-heater-service-symptoms",
    group: "Tankless Water Heater Service Symptoms",
    title: "Tankless Water Heater Repair: Shutting Off, Error Codes & Cold Showers",
    h1: "Tankless Water Heater Repair & Troubleshooting",
    urgency: "Urgent",
    costRange: "$175 – $650",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "tankless water heater repair near me",
      "tankless water heater keeps shutting off",
      "tankless water heater goes cold during shower",
      "tankless water heater error code service",
      "tankless heater not heating water",
    ],
    summary:
      "When a tankless water heater keeps shutting off, flashes an error code, or turns cold mid-shower, the cause is usually scale buildup on the heat exchanger, a dirty flame sensor, or an undersized gas supply.",
    warningSigns: [
      "Flashing error code on the digital controller panel",
      "Cold water sandwich or sudden temperature drop mid-shower",
      "Unit ignites briefly then shuts down repeatedly",
    ],
    whatToDoNow: [
      "Write down the exact error code displayed before resetting power",
      "Check that your gas shutoff valve is open and intake air screen isn't blocked",
      "Call a licensed tankless specialist — DIY disassembly can void heat-exchanger warranties",
    ],
    questionsToAsk: [
      "Do you service my specific tankless brand (Rinnai, Navien, Rheem, Noritz)?",
      "Do you stock common flow sensors, igniters and thermistors on the truck?",
      "Will you perform a full combustion and scale check during the visit?",
    ],
  },
  {
    slug: "tankless-descaling-and-maintenance",
    group: "Tankless Descaling & Maintenance",
    title: "Tankless Water Heater Descaling & Annual Flushing Service",
    h1: "Tankless Water Heater Descaling & Maintenance",
    urgency: "Standard",
    costRange: "$150 – $350",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "tankless water heater descaling service",
      "who flushes tankless water heaters",
      "tankless water heater maintenance near me",
      "tankless descaling cost",
      "tankless water heater needs cleaning",
    ],
    summary:
      "Hard water mineral scale coats tankless heat exchangers every 12 months, cutting efficiency and triggering overheating lockouts. Annual descaling keeps warranties valid and extends unit life past 15–20 years.",
    warningSigns: [
      "More than 12 months since the last flush (or 6 months in hard-water areas)",
      "Reduced hot water flow rate at faucets",
      "Subtle rumbling or higher gas/electric bills",
    ],
    whatToDoNow: [
      "Check if your unit has service isolation valves installed underneath",
      "Schedule annual descaling before peak winter cold-water temperatures arrive",
      "Ask about adding a scale-inhibitor filter if your city has hard water",
    ],
    questionsToAsk: [
      "Does the service include cleaning the inlet water filter and air intake screen?",
      "If my unit lacks service valves, how much to install a flush valve kit?",
      "Do you use food-grade descaling solution safe for my heat exchanger?",
    ],
  },
  {
    slug: "water-heater-leak-assessment",
    group: "Water Heater Leak Assessment",
    title: "Water Heater Leaking From Bottom or Top? Emergency Repair Guide",
    h1: "Water Heater Leak Assessment & Emergency Repair",
    urgency: "Emergency",
    costRange: "$150 – $2,400",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "water heater leaking from bottom repair",
      "plumber for leaking hot water tank",
      "water around base of water heater",
      "water heater leaking from top",
      "leaking water heater service near me",
    ],
    summary:
      "Water pooling around the base of a hot water tank is an urgent warning sign. Leaks from top fittings or the T&P relief valve are often repairable, while a rusted-through inner tank requires immediate replacement to prevent flooding.",
    warningSigns: [
      "Puddle forming around the drain pan or base of the tank",
      "Dripping from the side temperature & pressure (T&P) relief pipe",
      "Rusty streaks on the tank jacket or lukewarm water",
    ],
    whatToDoNow: [
      "Turn off the cold-water shutoff valve above the tank immediately",
      "Switch the gas valve to OFF or flip the electric water heater breaker",
      "Call a 24/7 plumber right away before the tank ruptures and damages flooring",
    ],
    questionsToAsk: [
      "Can you diagnose whether the leak is a replaceable valve/fitting vs. a failed tank?",
      "Do you carry standard 40- and 50-gallon replacement tanks for same-day install?",
      "Does your quote include haul-away of the old tank and a new drain pan?",
    ],
  },
  {
    slug: "electric-water-heater-heating-failures",
    group: "Electric Water Heater Heating Failures",
    title: "Electric Water Heater Not Heating? Element & Thermostat Repair",
    h1: "Electric Water Heater Heating Failure Repair",
    urgency: "Urgent",
    costRange: "$180 – $480",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "electric water heater not heating repair",
      "water heater element replacement service",
      "electric hot water tank repair near me",
      "water heater thermostat replacement plumber",
      "electric water heater runs out of hot water",
    ],
    summary:
      "If your electric water heater delivers cold water or runs out after 5 minutes, a burned-out upper/lower heating element or faulty thermostat is usually to blame — a fast, affordable repair when the tank itself isn't leaking.",
    warningSigns: [
      "Water turns cold halfway through a single shower (classic lower-element failure)",
      "No hot water at all or tripped high-limit reset button",
      "Water heater breaker trips repeatedly",
    ],
    whatToDoNow: [
      "Check your main electrical panel for a tripped double-pole 30A breaker",
      "Never open the access panels without shutting off power at the breaker first",
      "Call a licensed plumber to test resistance on both elements and thermostats",
    ],
    questionsToAsk: [
      "Should I replace both heating elements and thermostats together while the tank is drained?",
      "How old is my tank — is repair still cost-effective vs. replacement?",
      "Do you check the anode rod and flush sediment during element replacement?",
    ],
  },
  {
    slug: "hot-water-recirculation-installation",
    group: "Hot Water Recirculation Installation",
    title: "Hot Water Recirculation Pump Installation & Instant Hot Water",
    h1: "Hot Water Recirculation System Installation",
    urgency: "Standard",
    costRange: "$450 – $1,400",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "hot water recirculation pump installer",
      "plumber for instant hot water circulation",
      "hot water takes too long to reach bathroom",
      "install hot water recirculation system",
      "recirculation pump installation cost",
    ],
    summary:
      "Waiting 2–3 minutes for hot water wastes thousands of gallons a year. A hot water recirculation pump delivers near-instant hot water to distant bathrooms with either a dedicated return line or a smart under-sink crossover valve.",
    warningSigns: [
      "Master bath or upstairs shower takes 60+ seconds to get warm",
      "High water bills from running taps while waiting for hot water",
      "Large single-story or multi-story home with far-away plumbing fixtures",
    ],
    whatToDoNow: [
      "Note which fixture is farthest from your water heater",
      "Check if there is a 120V electrical outlet near your water heater",
      "Ask a local plumber about timer- or motion-activated pumps to save energy",
    ],
    questionsToAsk: [
      "Do I need a dedicated return line or can you install a retrofit crossover valve?",
      "Is the pump compatible with my tank or tankless water heater?",
      "Does it include a smart timer so it only runs during peak hours?",
    ],
  },
  {
    slug: "hidden-leaks-and-unexplained-water-bills",
    group: "Hidden Leaks & Unexplained Water Bills",
    title: "Water Bill Doubled With No Visible Leak? Hidden Leak Detection",
    h1: "Hidden Water Leak Detection & High Water Bill Investigation",
    urgency: "Urgent",
    costRange: "$200 – $650",
    moneyServiceSlug: "leak-detection",
    queries: [
      "high water bill plumber leak detection",
      "water bill doubled no visible leak",
      "hidden water leak detection near me",
      "plumber to find leak inside wall",
      "water meter indicates a leak service",
    ],
    summary:
      "A sudden spike in your water bill or a spinning water meter when all faucets are off means water is escaping somewhere underground, inside a wall, or under your foundation. Electronic leak detection pinpoints it without tearing open walls.",
    warningSigns: [
      "Monthly water bill jumped 30–200% with normal household usage",
      "Water meter leak indicator triangle spins with all fixtures shut off",
      "Musty odor, warm floor spots, or faint hissing behind drywall",
    ],
    whatToDoNow: [
      "Shut off all indoor/outdoor taps and watch your street water meter for 5 minutes",
      "Check toilets for silent flapper leaks using food coloring in the tank",
      "Call a leak detection specialist with acoustic and thermal imaging gear",
    ],
    questionsToAsk: [
      "Do you use non-invasive acoustic or thermal detection before cutting drywall?",
      "Can you pinpoint both indoor wall leaks and underground yard leaks?",
      "Do you provide a leak report I can submit to my utility for a bill credit?",
    ],
  },
  {
    slug: "slab-leak-detection-and-repair",
    group: "Slab Leak Detection & Repair",
    title: "Slab Leak Detection & Under-Concrete Pipe Repair Specialists",
    h1: "Slab Leak Detection & Under-Foundation Repair",
    urgency: "Emergency",
    costRange: "$500 – $3,500+",
    moneyServiceSlug: "leak-detection",
    queries: [
      "slab leak detection near me",
      "plumber for water leak under slab",
      "slab leak repair company",
      "water leaking under concrete floor",
      "slab leak inspection cost",
    ],
    summary:
      "Water pipes leaking beneath a concrete slab foundation can erode soil, warp flooring, and crack foundations fast. Specialists locate the exact leak electronically and repair it via spot access, rerouting overhead, or trenchless lining.",
    warningSigns: [
      "Warm or damp spot on tile, hardwood, or carpet floor",
      "Sound of running water under the floor when everything is off",
      "Water heater running nonstop or sudden drop in hot water pressure",
    ],
    whatToDoNow: [
      "Turn off the hot-water valve on your water heater to see if the meter stops spinning",
      "Move rugs and electronics away from damp flooring",
      "Call a slab leak specialist — ask about overhead PEX rerouting vs. breaking concrete",
    ],
    questionsToAsk: [
      "Will you compare spot repair vs. overhead PEX rerouting for my home?",
      "Do you provide documentation for homeowners insurance claims?",
      "How accurately can you pinpoint the leak before any concrete work?",
    ],
  },
  {
    slug: "copper-pinhole-leaks-and-pipe-deterioration",
    group: "Copper Pinhole Leaks & Pipe Deterioration",
    title: "Copper Pipe Pinhole Leak Repair & Repiping Options",
    h1: "Copper Pinhole Leak Repair & Pipe Deterioration",
    urgency: "Urgent",
    costRange: "$225 – $950+",
    moneyServiceSlug: "leak-detection",
    queries: [
      "copper pipe pinhole leak repair",
      "plumber for repeated copper pipe leaks",
      "small leak in copper water pipe",
      "copper pipe leaking inside wall",
      "copper plumbing repair near me",
    ],
    summary:
      "Pinhole leaks in copper pipes are caused by aggressive water chemistry, high water velocity, or internal pitting corrosion. One pinhole can be patched quickly, while repeated leaks signal it's time to plan a partial or whole-house PEX repipe.",
    warningSigns: [
      "Green or bluish-white crust (verdigris) forming on exposed copper lines",
      "Tiny misting spray or slow drip staining ceilings and drywall",
      "Two or more pinhole leaks occurring within 12–18 months",
    ],
    whatToDoNow: [
      "Shut off the nearest isolation valve or main water shutoff",
      "Place a bucket and towel beneath the drip — avoid relying on temporary rubber clamps",
      "Have a plumber cut out the pitted section and test your home's water pressure",
    ],
    questionsToAsk: [
      "Can you inspect the inside of the removed copper section for widespread pitting?",
      "Is my water pressure above 70 PSI (which accelerates pinhole erosion)?",
      "What does a targeted section repair cost vs. repiping that branch in PEX?",
    ],
  },
  {
    slug: "main-water-service-line-replacement",
    group: "Main Water Service Line Replacement",
    title: "Main Water Line Replacement & Underground Service Line Repair",
    h1: "Main Water Service Line Repair & Replacement",
    urgency: "Urgent",
    costRange: "$1,500 – $5,500",
    moneyServiceSlug: "leak-detection",
    queries: [
      "main water line replacement contractor",
      "underground water line repair near me",
      "replace water line from street to house",
      "trenchless water line replacement",
      "water service line replacement cost",
    ],
    summary:
      "A leaking or corroded main water service line between the street meter and your house causes soggy yards, discolored water, and severe pressure drops. Modern trenchless pulling replaces the entire line with minimal yard disruption.",
    warningSigns: [
      "Unexplained soggy patch or extra-green grass stripe in the front yard",
      "Water bubbling up near the curb, driveway, or foundation",
      "Low water pressure across every faucet in the home",
    ],
    whatToDoNow: [
      "Shut off the main valve inside your home — if the street meter still spins, the leak is in the yard line",
      "Avoid digging yourself before utility lines are marked (811)",
      "Get quotes from licensed plumbers who offer trenchless copper or PEX-A line pulling",
    ],
    questionsToAsk: [
      "Is trenchless water line replacement possible for my soil and distance?",
      "Do you handle 811 utility locates, city permits and inspections?",
      "Do you install a new ball-valve main shutoff and pressure regulator?",
    ],
  },
  {
    slug: "sewer-camera-inspections-for-recurring-backups",
    group: "Sewer Camera Inspections for Recurring Backups",
    title: "Sewer Camera Inspection: Diagnose Recurring Main Drain Backups",
    h1: "Sewer Line Camera Inspection for Recurring Backups",
    urgency: "Urgent",
    costRange: "$150 – $400",
    moneyServiceSlug: "sewer-line-repair",
    queries: [
      "sewer camera inspection near me",
      "plumber camera inspection recurring clog",
      "sewer line video inspection cost",
      "camera inspection before sewer repair",
      "main drain keeps backing up",
    ],
    summary:
      "If your main drain keeps backing up every few months, snaking alone is only buying time. A fiber-optic sewer camera inspection shows exact video proof of tree roots, cracked clay/cast-iron pipe, or a sewer belly before you spend thousands.",
    warningSigns: [
      "Main sewer line clogs more than once a year",
      "Multiple drains (toilet + tub + basement drain) back up simultaneously",
      "Buying an older home (pre-1980) with cast-iron, clay, or Orangeburg pipes",
    ],
    whatToDoNow: [
      "Stop running washing machines and dishwashers if the main line is currently backed up",
      "Locate your main sewer cleanout cap (usually near the foundation or basement)",
      "Request a recorded video copy and depth/location markings of any defect",
    ],
    questionsToAsk: [
      "Will I receive a copy of the recorded sewer video?",
      "Is the camera inspection fee credited toward drain cleaning or repair?",
      "Can your locator pinpoint the exact depth and spot in my yard?",
    ],
  },
  {
    slug: "trenchless-sewer-repair-choices",
    group: "Trenchless Sewer Repair Choices",
    title: "Trenchless Sewer Repair: Pipe Lining vs. Pipe Bursting Guide",
    h1: "Trenchless Sewer Line Repair & Replacement",
    urgency: "Standard",
    costRange: "$3,500 – $12,000",
    moneyServiceSlug: "sewer-line-repair",
    queries: [
      "trenchless sewer repair near me",
      "sewer pipe lining contractor",
      "pipe bursting sewer replacement",
      "replace sewer without digging whole yard",
      "trenchless sewer repair cost",
    ],
    summary:
      "Trenchless sewer repair (CIPP epoxy pipe lining or pipe bursting) restores or replaces a damaged main sewer line through one or two small access points — saving driveways, mature trees, and landscaping.",
    warningSigns: [
      "Camera inspection shows cracks, root intrusion, or corroded cast-iron pipe",
      "Sewer line runs beneath a driveway, patio, porch, or mature landscaping",
      "Need a permanent 50-year fix instead of repeated root clearing",
    ],
    whatToDoNow: [
      "Have a recent sewer camera video ready to compare quotes accurately",
      "Ask whether your pipe qualifies for CIPP lining or requires pipe bursting",
      "Get at least two written trenchless estimates with warranty terms",
    ],
    questionsToAsk: [
      "Is CIPP lining or pipe bursting better for my pipe's current condition?",
      "What warranty comes with the new liner or HDPE pipe (typically 25–50 years)?",
      "Are city permits, hydro-jet prep and final camera verification included?",
    ],
  },
  {
    slug: "sewer-root-blockages",
    group: "Sewer Root Blockages",
    title: "Tree Roots in Sewer Line? Root Removal & Hydro Jetting Service",
    h1: "Sewer Line Tree Root Removal & Prevention",
    urgency: "Urgent",
    costRange: "$250 – $750",
    moneyServiceSlug: "sewer-line-repair",
    queries: [
      "tree roots in sewer line plumber",
      "sewer root removal near me",
      "main drain clogged with roots",
      "roots keep blocking sewer pipe",
      "sewer line root cleaning service",
    ],
    summary:
      "Tree roots seek moisture through microscopic joints in clay and cast-iron sewer pipes, forming dense root balls that trap toilet paper and cause messy backups. Mechanical root cutters and high-pressure hydro jetting clear the full pipe diameter.",
    warningSigns: [
      "Gurgling toilets when the shower or washing machine drains",
      "Slow basement floor drains in a yard with mature trees",
      "Recurring main-line backups every spring or fall",
    ],
    whatToDoNow: [
      "Avoid chemical drain openers — they rarely dissolve woody roots and can corrode pipes",
      "Call a sewer specialist for mechanical root cutting or hydro jetting",
      "Follow up with a camera inspection to check if pipe lining is needed permanently",
    ],
    questionsToAsk: [
      "Do you clear roots with a full-size cutter head or hydro jetter?",
      "Will you run a camera afterward to confirm the line is 100% clear?",
      "Do you offer root-foaming maintenance or trenchless lining to stop regrowth?",
    ],
  },
  {
    slug: "kitchen-drain-grease-blockages",
    group: "Kitchen Drain Grease Blockages",
    title: "Kitchen Sink Grease Clog? Professional Kitchen Drain Cleaning",
    h1: "Kitchen Drain Grease Blockage & Sink Backup Cleaning",
    urgency: "Urgent",
    costRange: "$125 – $350",
    moneyServiceSlug: "drain-cleaning",
    queries: [
      "kitchen sink grease clog plumber",
      "kitchen drain keeps clogging",
      "professional kitchen drain cleaning",
      "grease clogged drain service near me",
      "sink backs up after running dishwasher",
    ],
    summary:
      "Cooking oils, soap scum, and food particles harden into a waxy plug deep inside kitchen branch lines. When the sink backs up after running the dishwasher, professional cable snaking or mini hydro-jetting restores full flow.",
    warningSigns: [
      "Water backs up into the kitchen sink whenever the dishwasher drains",
      "Double-basin sink pushes murky water from one side to the other",
      "Foul odor or slow drainage that returns days after plunging",
    ],
    whatToDoNow: [
      "Do NOT pour caustic liquid drain cleaners into a standing sink (safety hazard for plumbers)",
      "Run cold water only after clearing — avoid dumping grease or coffee grounds",
      "Call a drain pro to scour the full branch line past the P-trap",
    ],
    questionsToAsk: [
      "Will you snake all the way to the main stack or hydro-jet the grease buildup?",
      "Do you inspect the P-trap and dishwasher air-gap/drain hose?",
      "Is there a 30- to 90-day clog-free guarantee on the service?",
    ],
  },
  {
    slug: "shower-and-bathtub-drain-clogs",
    group: "Shower & Bathtub Drain Clogs",
    title: "Slow Shower or Bathtub Drain? Professional Hair Clog Removal",
    h1: "Shower & Bathtub Drain Clog Cleaning",
    urgency: "Standard",
    costRange: "$115 – $275",
    moneyServiceSlug: "drain-cleaning",
    queries: [
      "shower drain cleaning near me",
      "bathtub drains slowly plumber",
      "shower fills with water when running",
      "professional hair clog removal",
      "bathroom drain clog plumber",
    ],
    summary:
      "Standing ankle-deep water in your shower or tub is usually caused by tangled hair and soap residue lodged in the drum trap, overflow assembly, or branch line. A plumber clears the clog cleanly without scratching porcelain or damaging older pipes.",
    warningSigns: [
      "Water pools around your ankles within minutes of starting a shower",
      "Bathtub takes 5+ minutes to empty after a bath",
      "Gurgling sounds from the tub drain when the nearby toilet flushes",
    ],
    whatToDoNow: [
      "Skip harsh acid drain chemicals that can eat older metal traps and finish",
      "Check if the tub stopper linkage is stuck half-closed",
      "Call a local plumber if multiple bathroom fixtures are draining slowly",
    ],
    questionsToAsk: [
      "Can you clear the clog through the overflow plate without removing tile?",
      "If the nearby toilet also gurgles, will you check the shared branch line?",
      "Do you offer flat-rate pricing for standard bathroom drain clearing?",
    ],
  },
  {
    slug: "toilet-base-leaks-and-flange-repairs",
    group: "Toilet Base Leaks & Flange Repairs",
    title: "Toilet Leaking at Base or Rocking? Wax Ring & Flange Repair",
    h1: "Toilet Base Leak, Wax Ring & Flange Repair",
    urgency: "Urgent",
    costRange: "$175 – $475",
    moneyServiceSlug: "emergency-plumber",
    queries: [
      "toilet leaking around base plumber",
      "toilet flange repair near me",
      "toilet rocks when sitting on it",
      "toilet wax ring replacement service",
      "water on floor around toilet",
    ],
    summary:
      "Water seeping around the base of a toilet — or a toilet that rocks when you sit on it — means the wax seal has failed or the closet flange beneath is cracked. Prompt repair prevents hidden subfloor rot and downstairs ceiling stains.",
    warningSigns: [
      "Water appears around the base immediately after flushing",
      "Toilet shifts, wobbles, or rocks on the floor",
      "Persistent sewer smell in the bathroom or soft/stained flooring",
    ],
    whatToDoNow: [
      "Stop using the leaking toilet to prevent water from soaking into the subfloor",
      "Check that the leak isn't coming from the tank bolts or cold supply line",
      "Have a plumber pull the toilet, inspect the closet flange, and reset with a new seal",
    ],
    questionsToAsk: [
      "Do you inspect and repair cracked PVC or cast-iron closet flanges on the spot?",
      "Do you use reinforced wax rings or flange spacers if the tile floor is raised?",
      "Will you re-shim and caulk the base properly after testing?",
    ],
  },
  {
    slug: "running-toilets-and-weak-flushes",
    group: "Running Toilets & Weak Flushes",
    title: "Constantly Running Toilet or Weak Flush? Fill & Flush Valve Repair",
    h1: "Running Toilet & Weak Flush Repair",
    urgency: "Standard",
    costRange: "$125 – $300",
    moneyServiceSlug: "drain-cleaning",
    queries: [
      "toilet keeps running plumber",
      "toilet fill valve replacement service",
      "weak flushing toilet repair",
      "toilet tank keeps refilling",
      "running toilet repair near me",
    ],
    summary:
      "A single running toilet can waste 200+ gallons of water per day and add hundreds to your water bill. Replacing worn flappers, fill valves, or flush valves restores crisp, quiet flushing in under an hour.",
    warningSigns: [
      "Toilet tank randomly refills every 15–30 minutes (phantom flushing)",
      "Constant trickling sound or having to jiggle the handle to stop water",
      "Weak swirl that requires double-flushing",
    ],
    whatToDoNow: [
      "Drop a few drops of food coloring into the tank — if color appears in the bowl in 10 minutes, the flapper is leaking",
      "Turn the wall shutoff valve off overnight if the tank is overflowing continuously",
      "Call a plumber for a full tank rebuild kit (fill valve, flapper & supply line)",
    ],
    questionsToAsk: [
      "Will you replace both the fill valve and flapper/flush seal during one visit?",
      "Should we also check the rim jets if the flush feels sluggish?",
      "Is a new braided stainless supply line included?",
    ],
  },
  {
    slug: "bidet-and-smart-toilet-installation",
    group: "Bidet & Smart Toilet Installation",
    title: "Bidet & Smart Toilet Installation Plumber Guide",
    h1: "Bidet & Smart Toilet Plumbing Installation",
    urgency: "Standard",
    costRange: "$175 – $650",
    moneyServiceSlug: "emergency-plumber",
    queries: [
      "bidet installation plumber near me",
      "who installs a bidet toilet seat",
      "smart toilet installation service",
      "plumber to install bidet",
      "bidet plumbing installation cost",
    ],
    summary:
      "Installing an integrated smart toilet or heated bidet seat requires leak-free T-valve connections, proper shutoff compatibility, and safe GFCI outlet proximity. Professional installation protects your bathroom floor from slow fitting leaks.",
    warningSigns: [
      "Upgrading to a TOTO Washlet, Kohler, or one-piece smart bidet toilet",
      "Existing skirted toilet hides water supply connections",
      "Need a new cold-water shutoff valve or hot/cold mixing valve",
    ],
    whatToDoNow: [
      "Verify whether your bidet requires a nearby GFCI electrical outlet",
      "Check your toilet's rough-in measurement (usually 12 inches from wall to bolts)",
      "Have the manufacturer's install manual ready for your plumber",
    ],
    questionsToAsk: [
      "Have you installed skirted smart toilets or Washlet models before?",
      "Will you replace the old angle stop valve with a quarter-turn valve?",
      "Do you pressure-test all T-valve fittings for leaks before leaving?",
    ],
  },
  {
    slug: "pot-filler-and-touchless-kitchen-faucets",
    group: "Pot Filler & Touchless Kitchen Faucets",
    title: "Pot Filler & Touchless Kitchen Faucet Installation",
    h1: "Pot Filler & Touchless Kitchen Faucet Installation",
    urgency: "Standard",
    costRange: "$250 – $1,200",
    moneyServiceSlug: "leak-detection",
    queries: [
      "pot filler installation plumber",
      "plumber to install touchless faucet",
      "pot filler installation cost",
      "kitchen faucet installer near me",
      "add pot filler above stove",
    ],
    summary:
      "Adding a wall-mounted pot filler above your range or upgrading to a touchless kitchen faucet boosts convenience and kitchen value — and requires solid stud blocking and leak-free in-wall piping.",
    warningSigns: [
      "Remodeling a kitchen or adding a cold-water line behind the stove",
      "Current kitchen faucet leaks around the base or has low sprayer pressure",
      "Upgrading to a sensor-activated or pull-down commercial-style faucet",
    ],
    whatToDoNow: [
      "Confirm whether the stove sits on an interior wall or an insulated exterior wall",
      "Choose your faucet/pot filler model beforehand so rough-in height is exact",
      "Hire a licensed plumber to pressure-test the hidden wall line before backsplash tile goes up",
    ],
    questionsToAsk: [
      "Can you install an accessible shutoff valve for the pot filler line?",
      "What protection is needed if the pot filler goes on an exterior wall?",
      "Is removing the old faucet and replacing under-sink supply lines included?",
    ],
  },
  {
    slug: "frost-free-outdoor-faucets",
    group: "Frost-Free Outdoor Faucets",
    title: "Frost-Free Hose Bib & Outdoor Faucet Replacement",
    h1: "Frost-Free Outdoor Faucet & Hose Bib Installation",
    urgency: "Urgent",
    costRange: "$200 – $550",
    moneyServiceSlug: "leak-detection",
    queries: [
      "frost free hose bib installation",
      "outdoor faucet replacement plumber",
      "outside faucet leaks inside wall",
      "frost proof spigot installer near me",
      "replace old outdoor water faucet",
    ],
    summary:
      "An outdoor spigot that leaks inside the wall when you turn it on almost always has a freeze-split copper stem. Replacing it with a properly pitched frost-free hose bib prevents basement flooding every spring.",
    warningSigns: [
      "Water drips inside the basement or crawlspace only when the garden hose is turned on",
      "Outdoor spigot won't shut off completely or leaks around the vacuum breaker",
      "Older home with non-frost-proof outdoor sillcocks",
    ],
    whatToDoNow: [
      "Disconnect garden hoses immediately before freezing temperatures hit",
      "Turn off the interior shutoff valve feeding the outdoor faucet if it's leaking",
      "Have a plumber install a frost-free sillcock pitched slightly downward to drain",
    ],
    questionsToAsk: [
      "Does the new frost-free spigot include an anti-siphon vacuum breaker?",
      "Can you add an interior quarter-turn shutoff valve at the same time?",
      "Will you test the pipe inside the wall under full pressure?",
    ],
  },
  {
    slug: "shower-temperature-and-valve-problems",
    group: "Shower Temperature & Valve Problems",
    title: "Shower Valve & Cartridge Replacement: Fix Temperature Swings",
    h1: "Shower Temperature Fluctuation & Valve Replacement",
    urgency: "Standard",
    costRange: "$175 – $650",
    moneyServiceSlug: "water-heater-repair",
    queries: [
      "shower temperature changes plumber",
      "shower valve replacement service",
      "shower cartridge replacement near me",
      "shower only has hot water repair",
      "shower diverter repair plumber",
    ],
    summary:
      "Scalding bursts when a toilet flushes, a shower stuck on hot or cold, or a dripping showerhead point to a worn pressure-balancing cartridge or failing mixing valve. Replacing the cartridge usually fixes it without breaking tile.",
    warningSigns: [
      "Shower water suddenly turns scalding hot or freezing cold",
      "Handle spins freely, feels stiff, or won't shut the shower off completely",
      "Tub spout leaks heavily while the shower diverter is pulled up",
    ],
    whatToDoNow: [
      "Take a photo of your shower trim plate so the plumber can identify the brand (Moen, Delta, Kohler)",
      "Avoid forcing a stuck shower handle — it can snap the brass stem inside",
      "Call a plumber to replace the pressure-balancing cartridge or upgrade to a thermostatic valve",
    ],
    questionsToAsk: [
      "Can this be fixed with a cartridge swap, or does the full rough-in valve need replacing?",
      "If the valve body needs replacement, can you access it from the drywall behind the shower?",
      "Will you set the anti-scald temperature limit stop properly?",
    ],
  },
  {
    slug: "garbage-disposal-failures",
    group: "Garbage Disposal Failures",
    title: "Garbage Disposal Humming, Jammed or Leaking? Repair & Replacement",
    h1: "Garbage Disposal Repair & Replacement",
    urgency: "Standard",
    costRange: "$150 – $450",
    moneyServiceSlug: "drain-cleaning",
    queries: [
      "garbage disposal humming plumber",
      "garbage disposal replacement near me",
      "garbage disposal leaking underneath",
      "disposal jammed repair service",
      "plumber to replace garbage disposal",
    ],
    summary:
      "A disposal that hums without spinning is jammed; one leaking from the bottom body has a failed internal seal and needs replacement. A plumber can swap in a quiet, stainless-steel 3/4 HP unit in under an hour.",
    warningSigns: [
      "Motor hums loudly or trips the red reset button underneath",
      "Water drips from the bottom housing onto the under-sink cabinet floor",
      "Persistent foul odor or frequent kitchen sink backups",
    ],
    whatToDoNow: [
      "NEVER reach inside a disposal with your hand — switch off power at the wall first",
      "Place a shallow pan under a leaking disposal and avoid running the sink",
      "Call a plumber if the unit is over 8–10 years old or leaking from the bottom",
    ],
    questionsToAsk: [
      "Do you carry quiet 1/2 HP or 3/4 HP stainless-steel replacement disposals?",
      "Will you re-seal the sink flange and check the dishwasher drain knockout?",
      "Is clearing the P-trap included if the disposal caused a drain clog?",
    ],
  },
  {
    slug: "pressure-regulators-and-noisy-pipes",
    group: "Pressure Regulators & Noisy Pipes",
    title: "Water Pipes Bang When Faucet Shuts Off? Pressure Regulator & Water Hammer Repair",
    h1: "Water Pressure Regulator & Noisy Pipe Repair",
    urgency: "Standard",
    costRange: "$225 – $650",
    moneyServiceSlug: "leak-detection",
    queries: [
      "water pressure regulator replacement plumber",
      "water pipes bang when faucet shuts off",
      "high water pressure plumber",
      "low water pressure throughout house",
      "water hammer repair near me",
    ],
    summary:
      "Banging pipes (water hammer) and overly high water pressure (above 80 PSI) quietly destroy appliance valves, water heaters, and pipe joints. Replacing a failing PRV (pressure reducing valve) and adding arrestors protects your whole home.",
    warningSigns: [
      "Loud bang or thud inside walls when washing machine or faucets shut off",
      "Faucets blast aggressively or leak after hours",
      "Sudden drop in water pressure across every fixture in the house",
    ],
    whatToDoNow: [
      "Have a plumber test your static water pressure at an outdoor hose bib (ideal is 50–65 PSI)",
      "Don't ignore high pressure — it voids most water heater and dishwasher warranties",
      "Ask about installing water hammer arrestors at fast-closing laundry/dishwasher valves",
    ],
    questionsToAsk: [
      "Will you test my pressure before and after replacing the PRV?",
      "Should we also check the thermal expansion tank on my water heater?",
      "Do you install code-compliant water hammer arrestors for noisy pipes?",
    ],
  },
  {
    slug: "gas-lines-for-household-equipment",
    group: "Gas Lines for Household Equipment",
    title: "Gas Line Installation for Stoves, Dryers, Grills & Generators",
    h1: "Residential Gas Line Installation & Repair",
    urgency: "Emergency",
    costRange: "$300 – $1,800",
    moneyServiceSlug: "gas-line-repair",
    queries: [
      "gas line installation plumber near me",
      "gas line for outdoor grill installer",
      "gas dryer line installation service",
      "plumber to run gas line to stove",
      "generator gas line installation",
    ],
    summary:
      "Adding a natural gas line for a kitchen range, clothes dryer, outdoor BBQ grill, fireplace, or standby generator requires precise BTU load calculations, black-iron or CSST piping, and a certified pressure test.",
    warningSigns: [
      "Smell of rotten eggs / sulfur near any gas appliance (EVACUATE & call utility immediately)",
      "Converting from an electric stove or dryer to natural gas",
      "Installing a standby home generator, pool heater, or outdoor kitchen grill",
    ],
    whatToDoNow: [
      "If you smell gas right now, leave the house immediately and call 911 / your gas utility from outside",
      "For new installations, gather the BTU rating of the new appliance or generator",
      "Always hire a licensed plumber/gas fitter who pulls local permits and performs a pressure test",
    ],
    questionsToAsk: [
      "Will you calculate total household BTU load to confirm my meter can support the new line?",
      "Are municipal gas permits and pressure-test inspections included?",
      "Do you install a dedicated shutoff valve and sediment trap at each appliance?",
    ],
  },
  {
    slug: "basement-bathroom-sewage-ejector-pumps",
    group: "Basement Bathroom Sewage Ejector Pumps",
    title: "Sewage Ejector Pump Repair & Replacement for Basement Bathrooms",
    h1: "Basement Sewage Ejector Pump Repair & Installation",
    urgency: "Emergency",
    costRange: "$450 – $1,600",
    moneyServiceSlug: "sewer-line-repair",
    queries: [
      "sewage ejector pump replacement",
      "basement bathroom pump repair near me",
      "sewage ejector pump not working",
      "plumber for basement toilet pump",
      "sewage ejector pump installation",
    ],
    summary:
      "Basement bathrooms below the main sewer line rely on a sealed sewage ejector pump to lift waste up and out. When the float switch sticks, the pump burns out, or the alarm sounds, fast replacement prevents basement sewage backups.",
    warningSigns: [
      "High-water alarm beeping on the basement sewage basin",
      "Basement toilet or shower backs up when flushed",
      "Pump runs continuously without shutting off or trips the breaker",
    ],
    whatToDoNow: [
      "Stop using all basement plumbing fixtures immediately",
      "Check if the pump's piggyback plug or GFCI breaker tripped",
      "Call a licensed plumber to inspect the check valve, float switch and cast-iron pump",
    ],
    questionsToAsk: [
      "Do you install heavy-duty cast-iron 1/2 HP sewage pumps (not plastic utility pumps)?",
      "Will you replace the check valve and verify the airtight basin lid seal?",
      "Can you add a high-water alarm if my basin doesn't have one?",
    ],
  },
];

export function getSymptomGuide(slug: string): SymptomGuide | undefined {
  return SYMPTOM_GUIDES.find((g) => g.slug === slug);
}
