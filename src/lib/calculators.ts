export type CalculatorAudience = "business" | "homeowner";

export interface CalculatorMeta {
  slug: string;
  shortTitle: string; // For navbar submenu
  title: string; // SEO title
  h1: string;
  audience: CalculatorAudience;
  badge: string;
  description: string;
  moneyServiceSlug?: string; // Links homeowner calculators to LeadSmart tracking + guides
  faqs: { q: string; a: string }[];
}

export const CALCULATORS: CalculatorMeta[] = [
  // ---- 4 PLUMBING BUSINESS OWNER CALCULATORS ----
  {
    slug: "plumber-hourly-rate",
    shortTitle: "Plumber Hourly Rate",
    title: "Plumber Hourly Rate & Break-Even Calculator (2026)",
    h1: "Plumber Hourly Rate & Break-Even Calculator",
    audience: "business",
    badge: "For Business Owners",
    description:
      "Calculate your true break-even hourly rate, recommended billable rate, and monthly revenue target based on salary, overhead, truck costs, and real billable hours.",
    faqs: [
      {
        q: "Why shouldn't I divide my annual costs by 2,080 hours?",
        a: "A 40-hour work week equals 2,080 total hours per year, but plumbing technicians typically only bill 25 to 32 hours per week after driving, supply runs, estimating, callbacks, and vacation. Dividing by real billable hours (usually 1,200–1,600/yr) prevents underpricing.",
      },
      {
        q: "What is a healthy net profit margin for a plumbing business?",
        a: "Well-run residential service plumbing companies typically target a 15%–25% net profit margin after paying owner wages, technician payroll, trucks, insurance, marketing, and overhead.",
      },
      {
        q: "What costs count as plumbing overhead?",
        a: "Include dispatch/CRM software, general liability and workers' comp insurance, state licensing, marketing/LeadSmart spend, shop rent, office admin, tool replacement, and accounting fees.",
      },
    ],
  },
  {
    slug: "flat-rate-pricing",
    shortTitle: "Flat-Rate Pricing & Quotes",
    title: "Flat-Rate Plumbing Pricing & Good/Better/Best Quote Calculator",
    h1: "Flat-Rate Plumbing Pricing & Quote Calculator",
    audience: "business",
    badge: "For Business Owners",
    description:
      "Build profitable upfront flat-rate plumbing quotes from your billable labor rate, task time, and parts markup — with automatic Good / Better / Best pricing tiers.",
    faqs: [
      {
        q: "Why do most successful plumbing shops use flat-rate pricing?",
        a: "Customers love knowing the exact price before work begins, and flat-rate pricing rewards skilled technicians who finish a standard 2-hour repair cleanly in 60 minutes without losing labor revenue.",
      },
      {
        q: "How does Good / Better / Best pricing increase average ticket size?",
        a: "Presenting three clear tiers (Standard Repair, Upgraded Parts + Extended Warranty, Full Replacement / Protection) lets homeowners choose their own comfort level and typically boosts average ticket value by 18%–35%.",
      },
    ],
  },
  {
    slug: "profit-margin-markup",
    shortTitle: "Profit Margin vs. Markup",
    title: "Plumbing Profit Margin vs. Markup Calculator",
    h1: "Plumbing Profit Margin vs. Markup Calculator",
    audience: "business",
    badge: "For Business Owners",
    description:
      "Instantly convert between markup and gross profit margin on plumbing jobs and parts, and benchmark your estimate against industry-standard 45%–65% service margins.",
    faqs: [
      {
        q: "What is the difference between markup and profit margin?",
        a: "Markup is the percentage added on top of your cost (Profit ÷ Cost). Profit margin is the percentage of the final selling price that you keep (Profit ÷ Revenue). For example, a 100% markup equals a 50% gross profit margin.",
      },
      {
        q: "What gross profit margin should plumbing service jobs hit?",
        a: "Residential plumbing service jobs generally need a 50%–65% gross profit margin to comfortably cover truck overhead, office staff, marketing, and still leave 15%–25% net profit.",
      },
    ],
  },
  {
    slug: "drain-pipe-slope",
    shortTitle: "Drain Pipe Slope & Fall",
    title: "Drain Pipe Slope & Fall Calculator (IPC & UPC Code)",
    h1: "Drain Pipe Slope & Fall Calculator (IPC / UPC)",
    audience: "business",
    badge: "Field Reference",
    description:
      "Calculate code-compliant plumbing drain pipe slope, drop per foot (1/4\" or 1/8\"), and total vertical fall in inches and feet for 1.5\" to 6\"+ DWV lines.",
    faqs: [
      {
        q: "What is the standard code slope for residential drain pipes?",
        a: "Under both IPC and UPC, horizontal drain pipes 2.5 inches or smaller require a minimum slope of 1/4 inch per foot (2% grade). Pipes 3 to 6 inches require at least 1/8 inch per foot (1% grade), though 1/4 inch per foot is still preferred on 3-inch residential lines when space allows.",
      },
      {
        q: "Can a drain pipe have too much slope?",
        a: "Yes. If a drain line slopes too steeply, liquids rush ahead and leave solid waste stranded inside the pipe, leading to recurring clogs. Keeping residential lines near 1/4 inch per foot (2%) ensures self-scouring flow.",
      },
    ],
  },

  // ---- 4 HOMEOWNER CALCULATORS (DIRECT LEADSMART CONVERTERS) ----
  {
    slug: "tankless-water-heater-sizing",
    shortTitle: "Tankless Water Heater Sizing",
    title: "Tankless Water Heater Sizing Calculator (GPM & BTU)",
    h1: "Tankless Water Heater Sizing Calculator",
    audience: "homeowner",
    badge: "For Homeowners",
    moneyServiceSlug: "water-heater-repair",
    description:
      "Find the exact GPM flow rate, groundwater temperature rise, and BTU or kW rating your home needs so your tankless water heater never runs cold mid-shower.",
    faqs: [
      {
        q: "Why does groundwater temperature matter for tankless sizing?",
        a: "A tankless unit heats incoming water on demand. In northern US states (40°F–45°F winter groundwater), the unit must achieve a 75°F–80°F temperature rise, which reduces maximum GPM output compared to southern states (65°F–70°F groundwater).",
      },
      {
        q: "Should I choose a gas or electric tankless water heater?",
        a: "For whole-house use with 2+ simultaneous showers, natural gas or propane condensing tankless units (180,000–199,000 BTU) easily outperform electric models and avoid expensive 200A–300A electrical panel upgrades.",
      },
    ],
  },
  {
    slug: "water-leak-cost",
    shortTitle: "Water Leak Cost Calculator",
    title: "Water Leak & Running Toilet Cost Calculator (Gallons & $ Lost)",
    h1: "Water Leak & Running Toilet Cost Calculator",
    audience: "homeowner",
    badge: "For Homeowners",
    moneyServiceSlug: "leak-detection",
    description:
      "See how many gallons and dollars a dripping faucet, running toilet, or hidden pipe leak wastes every month and year — and how fast a repair pays for itself.",
    faqs: [
      {
        q: "How much water does a running toilet waste?",
        a: "A moderately leaking toilet flapper wastes roughly 200 gallons per day (6,000 gallons/month), while a severely running toilet can waste 1,000+ gallons per day — adding $50 to $250+ per month to water and sewer bills.",
      },
      {
        q: "How can I check for a hidden water leak right now?",
        a: "Turn off every faucet, appliance, and irrigation zone, then watch your street water meter for 5–10 minutes. If the small leak indicator triangle or dial moves at all, you have an active leak.",
      },
    ],
  },
  {
    slug: "repipe-cost-estimator",
    shortTitle: "Whole-House Repipe Cost",
    title: "Whole-House Repipe Cost Estimator (PEX vs. Copper, 2026)",
    h1: "Whole-House Repipe Cost Estimator (PEX vs. Copper)",
    audience: "homeowner",
    badge: "For Homeowners",
    moneyServiceSlug: "leak-detection",
    description:
      "Estimate the installed cost and timeline to repipe your home in PEX-A or Type L Copper based on square footage, bathrooms, stories, and foundation type.",
    faqs: [
      {
        q: "Is PEX or Copper better for whole-house repiping?",
        a: "PEX-A is 30%–45% less expensive, quieter, more freeze-resistant, and resists pinhole corrosion in aggressive water. Type L Copper costs more but is UV-resistant, bacteriostatic, and preferred in certain local codes.",
      },
      {
        q: "How long does a whole-house repipe take?",
        a: "Most single-story and two-story homes are repiped in 2 to 4 days, with water typically restored each evening and drywall patching completed afterward.",
      },
    ],
  },
  {
    slug: "plumbing-cost-estimator",
    shortTitle: "Plumbing Repair Cost Estimator",
    title: "Plumbing Repair Cost Estimator (2026 US Price Guide)",
    h1: "Plumbing Repair Cost Estimator",
    audience: "homeowner",
    badge: "For Homeowners",
    moneyServiceSlug: "emergency-plumber",
    description:
      "Get instant 2026 US cost ranges for burst pipes, drain cleaning, water heater replacement, slab leaks, trenchless sewer repair, and gas lines — Standard vs. 24/7 Emergency.",
    faqs: [
      {
        q: "How much extra do 24/7 emergency plumbers charge?",
        a: "After-hours, weekend, and holiday emergency dispatch typically adds a 1.35× to 1.6× premium (or a $75–$175 emergency dispatch fee) compared to standard weekday scheduling.",
      },
      {
        q: "How do I avoid overpaying for a plumbing repair?",
        a: "Ask whether the company uses upfront flat-rate pricing, confirm whether the diagnostic fee is waived when you approve the repair, and compare quotes from 2–3 licensed local pros for non-emergency jobs.",
      },
    ],
  },
];

export const BUSINESS_CALCULATORS = CALCULATORS.filter((c) => c.audience === "business");
export const HOMEOWNER_CALCULATORS = CALCULATORS.filter((c) => c.audience === "homeowner");

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}
