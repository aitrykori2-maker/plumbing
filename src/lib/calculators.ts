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
        q: "Why shouldn't I divide my annual plumbing costs by 2,080 hours?",
        a: "A 40-hour work week equals 2,080 paid hours per year, but residential service plumbers typically only bill 24 to 30 hours per week after windshield drive time, supply-house runs, unpaid estimates, callbacks, paid holidays, and training. Dividing overhead by 2,080 instead of realistic billable hours (1,150–1,450/yr) underprices every truck by 35% to 45%.",
      },
      {
        q: "What is the difference between a plumber's loaded labor rate and billable rate?",
        a: "Your loaded labor cost includes gross technician wages plus payroll taxes (FICA, FUTA/SUTA), workers' compensation insurance, health/retirement benefits, and paid time off — typically 1.25× to 1.40× base hourly pay. Your billable rate stacks truck fleet costs, shop overhead, and target net profit on top of loaded labor.",
      },
      {
        q: "How much monthly truck and overhead burden does a typical residential plumbing van carry?",
        a: "Between commercial auto insurance, truck payment or depreciation, fuel, maintenance, general liability, dispatch CRM software, marketing/call acquisition, shop rent, and office payroll, a single fully stocked residential service van commonly carries $6,500 to $12,000+ per month in fixed overhead before turning a single wrench.",
      },
      {
        q: "What is a healthy net profit margin for a residential plumbing company?",
        a: "Well-run residential service plumbing shops typically target 15% to 25% net operating profit after paying a fair market salary to the owner (if working in the business), all technician payroll, fleet costs, marketing, and overhead. Below 10% leaves almost no reserve for slow seasons or truck replacements.",
      },
      {
        q: "How often should plumbing contractors recalculate their break-even hourly rate?",
        a: "Review your break-even rate at least twice a year — and immediately whenever technician wages, commercial auto/workers' comp insurance, fuel prices, or marketing lead costs jump by more than 5%. Leaving rates frozen for two years silently erodes net profit into single digits.",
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
        q: "Why do high-performing plumbing companies prefer flat-rate books over time-and-materials billing?",
        a: "Time-and-materials penalizes experience: a master plumber who diagnoses and swaps a shower cartridge cleanly in 35 minutes earns half as much as a slow helper who fumbles for 90 minutes. Flat-rate pricing rewards expertise, eliminates customer clock-watching, and delivers complete price transparency before any pipe is touched.",
      },
      {
        q: "How does presenting Good / Better / Best options raise average plumbing ticket size?",
        a: "Offering three clear written choices — Good (code-compliant repair of the immediate failure), Better (upgraded heavy-duty brass/stainless parts + extended warranty), and Best (full replacement or preventive protection) — removes pressure and lets homeowners choose value. Shops using structured three-option proposals routinely raise average tickets by 18% to 35%.",
      },
      {
        q: "Should flat-rate plumbing tasks include a buffer for unbillable drive time and callbacks?",
        a: "Yes. Rather than tacking on confusing line items, your underlying billable hourly rate in a flat-rate book already absorbs dispatch overhead, drive time, truck stock financing, and a 2%–4% warranty callback reserve so the quoted task price stays simple and profitable.",
      },
      {
        q: "How should parts markup work on inexpensive fittings vs. high-ticket equipment like water heaters?",
        a: "Use a sliding parts-markup scale rather than one rigid multiplier. Small truck-stock fittings ($5–$25 wax rings, valves, braided lines) commonly carry a 3× to 5× markup to cover inventory carrying costs, whereas big-ticket equipment ($1,000+ tankless heaters or boilers) usually uses a lower 1.35× to 1.75× multiplier so total installed pricing remains competitive.",
      },
      {
        q: "What should happen to the diagnostic dispatch fee when a customer approves a flat-rate quote?",
        a: "Many residential plumbing companies charge a $49–$99 diagnostic fee to inspect the system and present written options, then waive or credit that fee toward the approved flat-rate repair. That filters out non-serious calls while rewarding customers who move forward on the spot.",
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
        q: "Why is a 50% markup only a 33.3% gross profit margin?",
        a: "Markup divides profit by your cost, whereas profit margin divides profit by your selling price. If a water heater job costs you $1,000 in direct labor and materials and you mark it up 50%, you sell it for $1,500. Your $500 gross profit divided by $1,500 revenue is 33.3% gross margin — far short of a 50% margin target (which actually requires a 100% markup).",
      },
      {
        q: "What gross profit margin do residential plumbing service jobs need to stay profitable?",
        a: "Most residential service and repair plumbing businesses need a 55% to 65% gross profit margin (after direct field labor, permits, and parts/subcontractors) so that after paying 35%–40% in company overhead (trucks, dispatch, marketing, insurance, office), they retain a healthy 15%–25% net profit.",
      },
      {
        q: "Why do commercial and new-construction plumbing bids run lower margins than service calls?",
        a: "New-construction and commercial bids involve larger multi-week contracts with predictable site staging, fewer daily drive transitions, and lower marketing acquisition cost per dollar of revenue — so 25%–38% gross margin can still be profitable if job costing is tightly managed. Residential emergency service requires much higher gross margins per ticket.",
      },
      {
        q: "What costs belong in Cost of Goods Sold (COGS) before calculating gross profit margin?",
        a: "Direct COGS for a plumbing job includes wholesale parts and fixtures, permit/inspection fees, equipment rentals (excavators, hydro-jet trailers), subcontractor costs, and loaded field technician wages for the hours spent on that job. Office staff, marketing, and truck payments belong in overhead below gross profit.",
      },
      {
        q: "How do I use a gross margin divisor quickly in the field when building an estimate?",
        a: "Divide your total direct job cost by (1 − target gross margin). For a 60% gross margin, divide direct cost by 0.40 (a 2.5× multiplier). For a 50% gross margin, divide direct cost by 0.50 (a 2.0× multiplier). Never multiply cost by 1.50 expecting a 50% margin.",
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
        q: "What minimum slope do IPC and UPC require for residential drain pipes?",
        a: "Under IPC Table 704.1 and UPC Section 708.1, horizontal drainage pipes 2-1/2 inches in diameter or smaller require at least 1/4 inch of fall per linear foot (2% grade). Pipes 3 inches to 6 inches require a minimum of 1/8 inch per foot (1% grade), though most inspectors and pros still pitch 3-inch residential building drains at 1/4 inch per foot whenever joist depth allows.",
      },
      {
        q: "Why is sloping a horizontal drain pipe too steeply actually bad for flow?",
        a: "In horizontal DWV lines, water carries solid waste along at a self-scouring velocity of roughly 2 feet per second. If a horizontal drain line is pitched too steeply (such as 1/2\" to 1\" per foot over a long run), thin liquids race ahead and leave toilet paper and solids stranded along the dry pipe invert, causing chronic clogs.",
      },
      {
        q: "How do plumbers measure 1/4 inch per foot fall accurately with a torpedo or 4-foot level?",
        a: "On a standard graduated pitch level, align the outer edge of the bubble so it just touches the first graduation line on the high side (roughly 1/4\" per foot). On a standard 4-foot carpenter's level, tape a 1-inch spacer block under the downhill end — when the bubble reads dead level, your pipe sits at an exact 1/4-inch-per-foot (2%) slope.",
      },
      {
        q: "How much total vertical drop do I need for a 40-foot basement bathroom drain run?",
        a: "At the standard 1/4 inch per foot slope, a 40-foot run requires 10 inches of total vertical drop (40 × 0.25\"). For a 3-inch or 4-inch main building drain allowed at 1/8 inch per foot, 40 feet requires 5 inches of drop. If your existing main sewer exits the foundation wall higher than that final elevation, you will need a sealed sewage ejector pump.",
      },
      {
        q: "Do plumbing vent pipes also need to be sloped, and in which direction?",
        a: "Yes. Horizontal dry vent pipes must slope back downward toward the drain stack (typically at least 1/8\" to 1/4\" per foot) so rainwater entering the roof stack and interior condensation drain freely back into the waste system instead of pooling in a sagged vent and blocking airflow.",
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
        q: "Why does winter groundwater temperature dramatically shrink a tankless heater's GPM capacity?",
        a: "Tankless water heaters heat water instantaneously as it passes through the exchanger. In warm southern states (65°F–70°F tap water), raising water to 120°F requires only a 50°F–55°F temperature rise, so a 199,000 BTU gas unit yields 7.5–8.5 GPM. In northern winter climates (40°F incoming water), that same unit needs an 80°F rise and outputs closer to 4.5–5.0 GPM.",
      },
      {
        q: "How many GPM do modern showers, soaking tubs, and appliances actually draw?",
        a: "Standard federal low-flow showerheads use 1.8 to 2.5 GPM (older or multi-head rain showers can draw 3.5 to 5.0 GPM), kitchen faucets use 1.5 to 2.2 GPM, bathroom sinks use 1.0 to 1.5 GPM, dishwashers draw 1.0 to 1.5 GPM, and washing machines use 1.5 to 2.5 GPM. Always sum the fixtures your family realistically runs at the exact same time.",
      },
      {
        q: "Why do most whole-house tankless installers recommend gas over electric in 2+ bathroom homes?",
        a: "Natural gas or propane condensing tankless heaters pack up to 199,000 BTU/hr (equivalent to ~58 kW of heating power) into one compact wall box. Matching that in an electric tankless model requires a massive 36 kW unit pulling 150 amps across four dedicated breakers, which often forces an expensive 200A–300A electrical service upgrade.",
      },
      {
        q: "What happens if I oversize a gas tankless water heater compared to my peak demand?",
        a: "Slightly oversizing a modern modulating tankless unit (for example choosing 199,000 BTU instead of 150,000 BTU) is generally beneficial — high turndown ratios (10:1 to 15:1) let the burner throttle down smoothly to 13,000–18,000 BTU for a single hand-wash faucet while keeping plenty of headroom for cold January mornings.",
      },
      {
        q: "Do I still need a water softener or scale filter when upgrading to a tankless unit?",
        a: "If your local municipal or well water measures above 7 grains per gallon (gpg) of hardness, pairing your tankless installation with a whole-house water softener or inline scale-inhibitor cartridge protects the narrow heat-exchanger coils from calcium scaling and preserves your manufacturer warranty.",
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
        q: "How much water and money can a single silently running toilet waste each month?",
        a: "A lightly seeping toilet flapper wastes 150 to 250 gallons per day (4,500–7,500 gallons/month). A stuck fill valve or loudly running tank can waste 1,000 to 4,000+ gallons per day — easily pushing a household into punitive high-tier municipal water and sewer rates that add $100 to $400+ to a single monthly bill.",
      },
      {
        q: "Why do water leaks cost almost double when sewer charges are metered on water usage?",
        a: "Most US cities bill residential wastewater (sewer) fees based directly on every 1,000 gallons (or CCF) that passes through your drinking-water meter — often at a higher rate per gallon than fresh water itself. A leak doesn't just inflate water charges; it triggers tiered sewer surcharges unless you apply for a documented leak credit.",
      },
      {
        q: "How do I read my street water meter to calculate an exact leak rate in gallons per minute?",
        a: "Shut off all indoor faucets, appliances, and outdoor sprinklers. Record the exact meter digits (including the small sweep hand or decimal dial), wait exactly 15 minutes with zero water use, and read it again. Multiply the difference in gallons by 4 for gallons per hour, or by 96 for daily gallons wasted. (If your meter reads cubic feet, multiply by 7.48 to convert to gallons.)",
      },
      {
        q: "What is the fastest DIY test to check every toilet in my house for silent flapper leaks?",
        a: "Remove each toilet tank lid and squeeze 5 to 8 drops of dark food coloring (or a dye tablet) directly into the tank water — not the bowl. Wait 15 minutes without flushing. If any color tints the clear bowl water, your flapper or flush-valve gasket is leaking continuously into the drain.",
      },
      {
        q: "Will my water utility forgive part of my bill once a plumber fixes a hidden leak?",
        a: "Many municipal water departments offer a one-time annual leak-adjustment credit covering 50% to 100% of excess water and sewer volume caused by an underground or concealed pipe failure. Keep your licensed plumber's dated invoice detailing the location and repair, as utilities generally require proof within 30–60 days.",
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
        q: "Why is PEX-A usually 30% to 45% less expensive than Type L Copper for a whole-house repipe?",
        a: "Beyond copper's higher commodity price per foot, flexible PEX-A coils bend cleanly around framing with far fewer fittings, require smaller drywall access holes, and install in roughly half the labor hours of soldering rigid Type L copper sticks. PEX-A also expands slightly during freezes instead of splitting immediately and is immune to acidic copper pitting.",
      },
      {
        q: "Does a typical whole-house repipe quote include drywall patching, texture, and painting?",
        a: "Not always — verify this carefully in writing. Dedicated repipe specialists frequently include drywall patching and texture matching (leaving walls primed and ready for your paint), whereas general plumbing contractors often leave open access cuts for a separate drywall finisher. Expect $600 to $2,000+ if patching is billed separately.",
      },
      {
        q: "What is the difference between a PEX trunk-and-branch layout and a central manifold (home-run) system?",
        a: "A trunk-and-branch layout mimics traditional plumbing with a main 3/4-inch spine feeding 1/2-inch fixture branches — delivering hot water quickly with moderate material cost. A central PEX manifold runs a dedicated continuous line from one labeled shutoff panel straight to every single fixture, giving zero concealed wall joints and individual fixture shutoffs.",
      },
      {
        q: "How long will my family be without running water during a whole-house repipe?",
        a: "Experienced 2- to 4-person repipe crews complete most single-story and two-story homes in 2 to 4 days. Water is typically turned off only during working hours (roughly 9 AM to 4 PM) and restored every evening so you can still shower, cook, and flush toilets overnight while the project progresses.",
      },
      {
        q: "Which older residential pipe materials justify a proactive whole-house repipe before a flood?",
        a: "Three vintage supply materials carry high failure risk: gray polybutylene (PB) pipe installed from 1978 to 1995 (degrades internally from municipal chlorine), galvanized steel pipe over 45–50 years old (choked with internal rust and brown water), and Type M copper showing two or more recurring pinhole leaks.",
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
        q: "Why do plumbing repair quotes vary by 40% to 70% between US states and metro areas?",
        a: "Local labor markets, mandatory state licensing/insurance overhead, municipal permit fees, and housing complexity drive major regional swings. A water heater replacement or main drain clearing in a lower-cost Southern or Midwest metro may run $1,200 or $175 respectively, while the exact same job in coastal California, NYC, Seattle, or Boston reflects $120–$195/hr labor overhead and stricter inspection codes.",
      },
      {
        q: "How much extra do 24/7 emergency plumbers typically charge on nights, weekends, and holidays?",
        a: "Emergency after-hours dispatch generally carries either an upfront $75–$195 emergency call-out fee or a 1.35× to 1.6× labor multiplier compared to scheduled weekday appointments. If you can safely shut off the local fixture valve (like a toilet angle stop or under-sink valve) without losing water to the whole home, waiting until 8 AM Monday can save several hundred dollars.",
      },
      {
        q: "Why do two licensed plumbers sometimes give dramatically different estimates for the exact same repair?",
        a: "Price gaps usually trace to scope, parts quality, and warranty — not just profit. One quote might cover a basic builder-grade tank with a 6-year warranty and no permit, while another includes a commercial-grade valve, new expansion tank, shutoff upgrade, city permit inspection, haul-away, and a 2-year labor warranty. Always compare written line-by-line scope.",
      },
      {
        q: "Does a plumber's quoted diagnostic or trip fee count toward the repair total?",
        a: "Ask before booking. Many established residential plumbing companies charge $49–$99 to dispatch a licensed technician and diagnose the failure, then waive or credit 100% of that fee if you approve the repair on the spot. Companies advertising '$0 free estimates' often build diagnostic costs directly into higher flat-rate task pricing.",
      },
      {
        q: "Which plumbing repairs require a paid municipal permit in addition to the plumber's labor?",
        a: "Minor repairs like snaking a clogged drain, rebuilding a toilet tank, swapping a faucet cartridge, or clearing a garbage disposal rarely need permits. Water heater replacements, gas line extensions/repairs, whole-house repipes, main sewer replacements, and relocating fixture drains almost always require a city or county permit ($50–$350+ depending on municipality).",
      },
    ],
  },
];

export const BUSINESS_CALCULATORS = CALCULATORS.filter((c) => c.audience === "business");
export const HOMEOWNER_CALCULATORS = CALCULATORS.filter((c) => c.audience === "homeowner");

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}
