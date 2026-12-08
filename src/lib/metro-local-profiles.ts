import type { FaqItem } from "@/lib/service-guide-faqs";

export interface MetroLocalProfile {
  /** Key matches `${stateCode.toLowerCase()}/${citySlug}` */
  permitOffice: string;
  waterUtility: string;
  waterHardnessNote: string;
  housingAndSoilNote: string;
  sewerNote: string;
  /** 2 bespoke city-specific Q&As unique to this metro */
  uniqueFaqs: FaqItem[];
}

/**
 * Hand-authored hyper-local municipal, utility, soil, housing-stock, and regulatory
 * profiles for the Top 65 US metros by population.
 */
export const METRO_LOCAL_PROFILES: Record<string, MetroLocalProfile> = {
  "ny/new-york": {
    permitOffice: "NYC Department of Buildings (DOB)",
    waterUtility: "NYC DEP (Catskill, Delaware & Croton watersheds)",
    waterHardnessNote: "naturally soft surface water (~1.5–3 gpg), meaning minimal scale buildup though older brass/galvanized building risers still corrode internally",
    housingAndSoilNote: "pre-war brownstones, co-ops, and high-rise apartment buildings with shared vertical risers, steam radiators, and strict condo/co-op board insurance COI requirements",
    sewerNote: "combined storm-and-sanitary sewers overseen by NYC DEP, where homeowner responsibility extends from the house trap all the way to the street main spur",
    uniqueFaqs: [
      {
        q: "Do I need a NYC DOB Licensed Master Plumber (LMP) for gas or riser work in New York City?",
        a: "Yes. Inside the five boroughs, only a NYC DOB Licensed Master Plumber can legally pull Limited Alteration Application (LAA) permits, clear a Con Edison or National Grid gas red-tag shutdown, or perform Local Law 152 gas-piping repairs. Co-op and condo boards also typically require a Certificate of Insurance (COI) naming the building before work begins.",
      },
      {
        q: "Why do NYC apartments and brownstones often have low shower pressure even when street pressure is fine?",
        a: "Many pre-1960 Manhattan and outer-borough buildings still run original galvanized steel or brass risers whose interior diameter has rusted down to the width of a pencil. Replacing obstructed branch lines or failed pressure-balancing cartridges restores flow without waiting for a full building repipe.",
      },
    ],
  },
  "ca/los-angeles": {
    permitOffice: "Los Angeles Department of Building and Safety (LADBS)",
    waterUtility: "LADWP (Los Angeles Department of Water and Power)",
    waterHardnessNote: "moderately hard to very hard water (8–18 gpg depending on Owens Valley vs. Metropolitan Water District blend), accelerating water-heater sediment and fixture scale",
    housingAndSoilNote: "mid-century ranch homes, hillside properties with high static pressure zones, and stucco-clad slab foundations subject to seismic movement",
    sewerNote: "aging clay and cast-iron sewer laterals frequently invaded by ficus, eucalyptus, and palm tree roots — with mandatory sewer lateral compliance on major remodels",
    uniqueFaqs: [
      {
        q: "What LADBS rules apply when replacing a water heater in Los Angeles?",
        a: "LADBS requires a CSLB C-36 licensed plumber to pull a plumbing permit and install heavy-gauge seismic earthquake straps on the upper and lower third of the tank, a thermal expansion tank on closed systems, a properly piped T&P relief discharge line, and an ultra-low-NOx burner (or electric heat-pump model).",
      },
      {
        q: "Why do hillside homes in Los Angeles blow through pressure regulators and supply lines faster?",
        a: "Elevation changes across the Hollywood Hills, Silver Lake, Brentwood, and the Valley create street main pressures exceeding 100–130 PSI. Whenever a home's pressure-reducing valve (PRV) fails, excess pressure rapidly triggers slab leaks, running toilets, and blown washing-machine hoses.",
      },
    ],
  },
  "il/chicago": {
    permitOffice: "City of Chicago Department of Buildings",
    waterUtility: "Chicago Department of Water Management (Lake Michigan)",
    waterHardnessNote: "moderately hard Lake Michigan water (~7–8 gpg) with an active citywide Lead Service Line Replacement program for pre-1986 residential buildings",
    housingAndSoilNote: "brick two-flats, bungalows, and greystones with deep basements, cast-iron drain stacks, and strict City of Chicago copper/cast-iron material codes",
    sewerNote: "combined storm and sanitary sewers that back up into basements during heavy Lake Michigan rainstorms unless protected by an overhead sewer or flood-control check valve",
    uniqueFaqs: [
      {
        q: "Why does Chicago require its own City of Chicago Plumbing Contractor license in addition to Illinois IDPH?",
        a: "Chicago enforces its own municipal plumbing code — stricter than the standard IPC used in most US cities — requiring copper supply lines and cast-iron/approved DWV standards in many buildings. Always confirm both an Illinois Licensed Plumber credential and active City of Chicago contractor registration.",
      },
      {
        q: "What is the best permanent fix for Chicago basement backups during heavy rainstorms?",
        a: "Because Chicago runs a combined sewer system, standard backwater flappers can clog with debris. Many Chicago bungalow and two-flat owners install either an overhead sewer conversion (re-routing basement fixtures through a sealed ejector pit up above grade) or an exterior vault flood-control check valve.",
      },
    ],
  },
  "fl/miami": {
    permitOffice: "City of Miami Building Department & Miami-Dade RER",
    waterUtility: "Miami-Dade Water and Sewer Department (WASD — Biscayne Aquifer)",
    waterHardnessNote: "moderately hard limestone-filtered water (~5–7 gpg) paired with aggressive coastal salt humidity that corrodes outdoor copper and tankless cabinets",
    housingAndSoilNote: "concrete block and stucco homes built on shallow concrete slabs over porous oolitic limestone and high coastal water tables",
    sewerNote: "1950s–1970s under-slab cast-iron drain pipes suffering severe bottom-wall corrosion ('channeling') and coastal tidal infiltration",
    uniqueFaqs: [
      {
        q: "Why do so many 1950s–1970s Miami homes need cast-iron sewer pipe replacement or CIPP lining?",
        a: "South Florida's high water table, warm groundwater, and sandy limestone soil corrode buried cast-iron drains from both inside and out. Once the bottom of the pipe rusts away under the concrete slab, homeowners face recurring slow drains, sewer gnats, and cracked terrazzo or tile — solved via under-slab tunneling or structural CIPP epoxy lining.",
      },
      {
        q: "How do Miami-Dade building permits affect homeowners insurance renewals after a repipe?",
        a: "Florida insurers routinely require a closed municipal plumbing permit from Miami-Dade RER or your local city (Coral Gables, Miami Beach, Hialeah) verifying a whole-house PEX/copper repipe or new water heater before renewing 4-point inspection policies on older homes.",
      },
    ],
  },
  "tx/dallas": {
    permitOffice: "City of Dallas Development Services (Building Inspection)",
    waterUtility: "Dallas Water Utilities (DWU — surface reservoirs)",
    waterHardnessNote: "moderately hard to hard surface water (~6–10 gpg) with chloramine disinfection that wears rubber toilet flappers and water-heater anodes steadily",
    housingAndSoilNote: "concrete slab-on-grade and pier-and-beam homes built directly over highly expansive North Texas blackland clay",
    sewerNote: "shifted under-slab cast-iron sewer lines and broken clay yard laterals sheared by seasonal foundation heaving",
    uniqueFaqs: [
      {
        q: "Why are concrete slab leaks and hydrostatic sewer tests so common in Dallas?",
        a: "Dallas sits on some of the most expansive blackland clay in Texas. Wet springs and 100°F summer droughts make soil expand and shrink beneath foundations, snapping rigid under-slab copper water pipes and pulling cast-iron sewer joints apart. Licensed Dallas plumbers use hydrostatic testing and electronic listening gear to isolate leaks before recommending overhead PEX reroutes or tunneling.",
      },
      {
        q: "What is a Dallas 'green tag' gas test, and when do I need one?",
        a: "If Atmos Energy shuts off your gas meter for a leak or you add a new gas line for a stove or standby generator, a TSBPE Responsible Master Plumber must pull a City of Dallas plumbing permit, pressure-test the entire household gas system, and obtain the city inspector's green tag before Atmos unlocks the meter.",
      },
    ],
  },
  "pa/philadelphia": {
    permitOffice: "Philadelphia Department of Licenses and Inspections (L&I)",
    waterUtility: "Philadelphia Water Department (PWD — Delaware & Schuylkill rivers)",
    waterHardnessNote: "moderately hard river water (~6–9 gpg) with older residential lead and galvanized street service lines in historic row-home blocks",
    housingAndSoilNote: "19th- and early-20th-century brick row houses with narrow party-wall plumbing chases, basement house traps, and sidewalk curb vents",
    sewerNote: "combined sewers requiring a Philadelphia-specific basement main house trap and front sidewalk fresh-air inlet (curb vent)",
    uniqueFaqs: [
      {
        q: "What is the metal mushroom vent in my Philadelphia front sidewalk, and why does it clog?",
        a: "Philadelphia plumbing code requires a main house trap and front curb fresh-air inlet on row-home sewer laterals to block combined-sewer gas. Tree roots, debris dropped into damaged sidewalk caps, or rusted cast-iron house traps frequently cause basement backups right at that front curb trap.",
      },
      {
        q: "Does a plumber working in Philadelphia need a city Master Plumber license beyond PA HIC registration?",
        a: "Yes. Inside Philadelphia city limits, plumbers must hold an active City of Philadelphia Master Plumber license issued through L&I (separate from state PA Home Improvement Contractor registration) to legally pull permits and inspect water, drain, or gas work.",
      },
    ],
  },
  "tx/houston": {
    permitOffice: "Houston Permitting Center (Department of Public Works)",
    waterUtility: "Houston Public Works (Trinity & San Jacinto River reservoirs + groundwater)",
    waterHardnessNote: "moderate to hard blended water (6–13 gpg depending on surface vs. groundwater zone), paired with warm Gulf humidity",
    housingAndSoilNote: "slab-on-grade homes with attic-routed PEX/copper water lines (vulnerable during hard freezes) over shifting Gulf Coast gumbo clay",
    sewerNote: "under-slab cast-iron drains in pre-1980 neighborhoods (Meyerland, Heights, Memorial, Sharpstown) plus clay yard laterals stressed by oak roots and subsidence",
    uniqueFaqs: [
      {
        q: "How do Houston homeowners protect attic plumbing from sudden Gulf Coast winter freezes?",
        a: "Most Houston homes run domestic supply lines through unconditioned attics rather than basements. Insulating exposed attic copper or repiping brittle CPVC with freeze-tolerant PEX-A, adding insulated hose-bib covers, and installing a whole-house shutoff valve you can reach from the garage prevents catastrophic ceiling floods during Arctic fronts.",
      },
      {
        q: "Who inspects water heater replacements and gas repairs in the City of Houston?",
        a: "Inside Houston city limits, a TSBPE-licensed Responsible Master Plumber pulls permits through the Houston Permitting Center for water heaters, gas pressure tests (required for CenterPoint Energy green-tag turn-on), whole-house repipes, and main sewer replacements.",
      },
    ],
  },
  "ga/atlanta": {
    permitOffice: "City of Atlanta Office of Buildings (and Fulton/DeKalb county boards)",
    waterUtility: "City of Atlanta Department of Watershed Management (Chattahoochee River)",
    waterHardnessNote: "naturally soft surface water (~1.5–3 gpg), which avoids heavy calcium scale but can be mildly aggressive on older copper piping if pH drops",
    housingAndSoilNote: "mix of historic Intown Craftsman bungalows with crawlspaces and 1980s–1990s suburban homes originally built with failure-prone gray polybutylene supply pipes",
    sewerNote: "heavy Piedmont red clay soil and dense oak/pine root networks breaking vintage clay sewer laterals in older Intown neighborhoods",
    uniqueFaqs: [
      {
        q: "Why do so many Metro Atlanta homeowners replace gray polybutylene pipes before selling?",
        a: "Hundreds of thousands of Atlanta-area homes built between 1978 and 1995 used gray polybutylene (PB) water piping from the street main and throughout walls. Because chlorinated municipal water degrades PB from inside until fittings burst suddenly, Atlanta home inspectors and insurers routinely flag it for full PEX-A or copper repiping.",
      },
      {
        q: "Will Atlanta Watershed credit my water bill if a hidden underground main line leaks?",
        a: "Yes — City of Atlanta Watershed Management (and neighboring Fulton/DeKalb/Cobb water utilities) offer formal leak-adjustment credits on qualifying hidden plumbing leaks once you submit a licensed Georgia Master Plumber's repair receipt showing the leak was fixed.",
      },
    ],
  },
  "dc/washington": {
    permitOffice: "DC Department of Buildings (DOB)",
    waterUtility: "DC Water (Potomac River via Washington Aqueduct)",
    waterHardnessNote: "moderately hard river water (~6–8 gpg) with an active Lead Free DC replacement initiative for historic private-side lead service pipes",
    housingAndSoilNote: "historic brick row homes, English basements, and pre-war apartment buildings with tight masonry chases and legacy cast-iron waste stacks",
    sewerNote: "combined storm-and-sanitary sewers in central DC neighborhoods where basement backwater valves protect lower-level apartments during flash storms",
    uniqueFaqs: [
      {
        q: "Can a Maryland or Virginia licensed plumber legally pull permits inside Washington, DC?",
        a: "No. Even though plumbers frequently commute across the Beltway, any residential plumbing or gas-fitting work performed inside the District legally requires an active DC DLCP Master Plumber / Gasfitter license and DC DOB trade permit.",
      },
      {
        q: "How can DC row-home owners check if their water service line is eligible for Lead Free DC replacement?",
        a: "Check DC Water's online service-line inventory map by street address. When DC Water upgrades public-side lines or through its private-side assistance blocks, eligible homeowners can get aging lead water mains upgraded to copper at significantly reduced or zero cost.",
      },
    ],
  },
  "ma/boston": {
    permitOffice: "Boston Inspectional Services Department (ISD)",
    waterUtility: "Boston Water and Sewer Commission (BWSC — Quabbin & Wachusett reservoirs)",
    waterHardnessNote: "very soft reservoir water (~1–2 gpg), reducing tank lime scale while older Boston brownstones still contend with brass/galvanized corrosion and lead service lines",
    housingAndSoilNote: "century-old triple-deckers, brick brownstones, and tight urban basements with steam/hydronic boilers and cast-iron waste stacks",
    sewerNote: "aging brick and clay street laterals managed alongside BWSC, with strict grease-trap and backwater protection rules in low-lying Back Bay and South Boston",
    uniqueFaqs: [
      {
        q: "Why must every valve or water heater installed in Boston appear on the Massachusetts Approved Products list?",
        a: "Under Massachusetts 248 CMR plumbing code — enforced strictly by Boston ISD inspectors — plumbers may only install fixtures, shutoff valves, and water heaters registered with the Massachusetts Board of State Examiners of Plumbers and Gas Fitters, and a permit is required even for routine water-heater swaps.",
      },
      {
        q: "What causes sudden frozen-pipe bursts in Boston triple-deckers and brownstones?",
        a: "Uninsulated exterior brick walls, drafty basement sill boxes, and rear-porch kitchen stacks lose heat rapidly during sub-zero New England cold snaps. Installing frost-free sillcocks, insulating rim joists, and keeping cabinet doors open along outer walls prevents winter floods.",
      },
    ],
  },
  "az/phoenix": {
    permitOffice: "City of Phoenix Planning & Development Department",
    waterUtility: "City of Phoenix Water Services (Salt, Verde & Colorado rivers)",
    waterHardnessNote: "very hard to extremely hard water (14–20+ gpg), causing fast calcium scaling in water heaters, RO membranes, and tankless exchangers",
    housingAndSoilNote: "post-tension and conventional concrete slab homes with copper hot-water lines routed beneath the slab and attic water lines exposed to 140°F+ summer heat",
    sewerNote: "desert-soil settling and aggressive mesquite, ficus, and palo verde tree roots invading older ABS and clay sewer laterals",
    uniqueFaqs: [
      {
        q: "Why do water heaters in Phoenix last only 6 to 8 years without a water softener?",
        a: "Phoenix tap water regularly tests between 15 and 20 grains per gallon of dissolved calcium and magnesium. Heavy mineral sediment blankets the bottom of gas and electric tanks within 2–3 years, overheating the inner glass lining and consuming sacrificial anode rods twice as fast as in soft-water cities.",
      },
      {
        q: "When does an Arizona ROC CR-37 plumbing license legally apply in Phoenix?",
        a: "Under Arizona law, any plumbing repair or installation over $1,000 (parts + labor) — or any permitted job like a water heater swap, gas line, or slab reroute — requires a licensed Arizona ROC plumbing contractor (CR-37 or R-37).",
      },
    ],
  },
  "wa/seattle": {
    permitOffice: "Seattle Department of Construction & Inspections (SDCI)",
    waterUtility: "Seattle Public Utilities (Cedar & Tolt River mountain watersheds)",
    waterHardnessNote: "very soft mountain surface water (~1.5–2.5 gpg), producing clean fixtures with almost no hard-water lime scale",
    housingAndSoilNote: "early-1900s Craftsman bungalows with galvanized water lines, steep hillside properties, and seismic water-heater strapping requirements",
    sewerNote: "older clay and concrete side sewers (often shared between neighboring lots) heavily affected by winter rainfall and cedar/maple roots — regulated under SDCI Side Sewer permits",
    uniqueFaqs: [
      {
        q: "What is a Seattle 'shared side sewer,' and why do I need an SDCI registered contractor to repair it?",
        a: "Many pre-1950 Seattle bungalows share a single buried clay or concrete side sewer with a next-door neighbor before tying into the city main. Repairs on side sewers require a separate Seattle SDCI side-sewer permit and a Registered Side Sewer Contractor experienced in trenchless lining or bursting.",
      },
      {
        q: "How do I verify a Seattle plumber's Washington L&I credentials before hiring?",
        a: "Confirm two things on Washington L&I's Verify portal: an active Plumbing Contractor license (bonded and insured) for the company, and an active Journey Level (PL01) or Residential Specialty (PL02) card for the technician entering your home.",
      },
    ],
  },
  "ca/san-francisco": {
    permitOffice: "San Francisco Department of Building Inspection (SFDBI)",
    waterUtility: "SFPUC (Hetch Hetchy Sierra Nevada mountain water)",
    waterHardnessNote: "exceptionally soft Sierra snowmelt water (~1–3 gpg), though historic Edwardian and Victorian buildings often have aging galvanized iron and lead service branches",
    housingAndSoilNote: "steep hillside Victorians, Edwardians, and multi-unit flats with tight structural chases, seismic shutoff valves, and high hill-zone static water pressures",
    sewerNote: "combined storm-and-sanitary sewer system overseen by SFPUC with strict backflow/backwater prevention for low-elevation basements",
    uniqueFaqs: [
      {
        q: "Are earthquake gas shutoff valves or seismic water-heater straps required in San Francisco?",
        a: "Yes. SFDBI strictly enforces California Title 24 dual seismic strapping on every water heater replacement, and many San Francisco property transfers and major remodels also incorporate seismic-actuated automatic gas shutoff valves for safety.",
      },
      {
        q: "Why does the Bay Area's BAAQMD rule affect future gas water heater replacements in San Francisco?",
        a: "The Bay Area Air Quality Management District has enacted phased zero-NOx appliance standards transitioning residential replacements toward ultra-efficient electric heat-pump water heaters. A C-36 San Francisco plumber can advise on current compliance timelines and BayREN rebates.",
      },
    ],
  },
  "mi/detroit": {
    permitOffice: "City of Detroit Buildings, Safety Engineering & Environmental Dept. (BSEED)",
    waterUtility: "Great Lakes Water Authority / Detroit Water & Sewerage (DWSD)",
    waterHardnessNote: "moderately hard Great Lakes water (~6–7 gpg) with active city lead-service-line replacements in pre-1950 neighborhoods",
    housingAndSoilNote: "brick colonials, bungalows, and Tudor homes with full basements, older galvanized supply pipes, and legacy clay house sewers",
    sewerNote: "combined municipal sewers prone to heavy summer storm surcharges, making backwater valves and battery-backup sump pumps critical for Metro Detroit basements",
    uniqueFaqs: [
      {
        q: "How can Detroit homeowners stop recurring basement sewage backups during heavy summer storms?",
        a: "Detroit's combined storm-and-sanitary sewers surcharge quickly during cloudbursts. Having a Michigan-licensed plumber camera-inspect your clay crock/lateral for roots and install a properly accessible backwater check valve (or overhead sewer conversion) protects finished basements.",
      },
      {
        q: "What licenses should a Detroit plumber hold under Michigan LARA?",
        a: "Verify both an active Michigan Plumbing Contractor license and Master Plumber license through Michigan LARA (plus Detroit BSEED contractor registration when pulling city permits).",
      },
    ],
  },
  "ca/san-diego": {
    permitOffice: "City of San Diego Development Services Department (DSD)",
    waterUtility: "City of San Diego Public Utilities (Colorado River & State Water Project)",
    waterHardnessNote: "very hard imported water (14–18 gpg), driving rapid tank scale, mineral-crusted angle stops, and copper pinhole corrosion",
    housingAndSoilNote: "slab-on-grade coastal and mesa homes, steep canyon lots, and salt-exposed beach neighborhoods from La Jolla to Imperial Beach",
    sewerNote: "older clay and cast-iron laterals invaded by eucalyptus, bougainvillea, and ficus roots across North Park, Clairemont, and Mission Hills",
    uniqueFaqs: [
      {
        q: "Why do San Diego homes experience so many copper slab leaks and corroded shutoff valves?",
        a: "San Diego's 15+ gpg hard water combined with high hillside water pressures (often 85–110+ PSI) rapidly wears out pressure-reducing valves and scours under-slab copper hot lines. Testing static pressure annually and installing a whole-house conditioner prevents costly slab failures.",
      },
      {
        q: "Do San Diego water heater installs require a DSD permit and seismic strapping?",
        a: "Yes — City of San Diego DSD requires a CSLB C-36 plumber to permit water heater replacements and install dual seismic straps, expansion tanks, sediment traps, and low-NOx or heat-pump compliant units.",
      },
    ],
  },
  "mn/minneapolis": {
    permitOffice: "City of Minneapolis Construction Code Services (CCS)",
    waterUtility: "Minneapolis Public Works Water Treatment (Mississippi River — lime-softened)",
    waterHardnessNote: "municipally lime-softened to a comfortable ~4–5 gpg inside Minneapolis proper, whereas many outer Twin Cities well-water suburbs run 15–22+ gpg hard",
    housingAndSoilNote: "early-20th-century bungalows and story-and-a-half homes with deep basements, cast-iron stacks, and extreme 6-foot winter frost lines",
    sewerNote: "older clay building sewers in Minneapolis neighborhoods heavily affected by boulevard elm/maple roots and spring snowmelt",
    uniqueFaqs: [
      {
        q: "Why does Minneapolis water feel softer than outer Twin Cities suburbs?",
        a: "Minneapolis operates its own lime-softening treatment plant on Mississippi River water (delivering ~4–5 gpg), whereas many suburban communities drawing from deep groundwater aquifers have 15–22 gpg hardness requiring whole-house water softeners.",
      },
      {
        q: "What winter plumbing steps prevent burst pipes during sub-zero Minneapolis cold snaps?",
        a: "Disconnect all garden hoses before October freezes, upgrade old exterior spigots to 10- or 12-inch frost-free sillcocks pitched outward, insulate basement rim joists behind kitchen/bath lines, and verify that your Minnesota DLI-bonded plumber pulls Minneapolis CCS permits on water-heater or main-line work.",
      },
    ],
  },
  "fl/tampa": {
    permitOffice: "City of Tampa Construction Services & Hillsborough County",
    waterUtility: "Tampa Water Department (Hillsborough River & Tampa Bay Water blend)",
    waterHardnessNote: "moderately hard to hard limestone-influenced water (8–14 gpg) that accelerates tankless scaling and fixture mineral deposits",
    housingAndSoilNote: "1950s–1980s concrete slab homes with deteriorating under-slab cast-iron drains, high water tables, and attic-routed supply repipes",
    sewerNote: "aging cast-iron under-slab drain lines in South Tampa, Seminole Heights, and Carrollwood, plus oak-root intrusion in sandy yards",
    uniqueFaqs: [
      {
        q: "Why do older South Tampa and Seminole Heights homes need sewer camera scopes?",
        a: "Many pre-1975 Tampa homes sit on concrete slabs over original cast-iron sewer pipes that corrode along the bottom invert in Florida's sandy, high-water-table soil. A $200–$350 camera inspection reveals whether hydro-jet descaling, trenchless CIPP lining, or tunneling is needed before a floor backup strikes.",
      },
      {
        q: "How do I verify a Tampa plumber is properly licensed in Florida?",
        a: "Look up their State Certified Plumbing Contractor license ('CFC' prefix) or Hillsborough County Registered license ('RF' prefix) on Florida DBPR's portal — especially important before signing a whole-house repipe or water heater permit contract.",
      },
    ],
  },
  "co/denver": {
    permitOffice: "Denver Community Planning and Development (CPD)",
    waterUtility: "Denver Water (Rocky Mountain snowmelt reservoirs)",
    waterHardnessNote: "soft to moderately soft mountain snowmelt (~3–7 gpg depending on Marston vs. Moffat plant), with an active citywide Lead Reduction Program replacing lead service lines",
    housingAndSoilNote: "historic brick Denver Squares and bungalows alongside newer Front Range subdivisions sitting over expansive bentonite clay soil",
    sewerNote: "clay sewer laterals shifted into low bellies by heaving Front Range soils and invaded by mature cottonwood/maple tree roots",
    uniqueFaqs: [
      {
        q: "How does Denver's expansive bentonite clay soil cause recurring sewer backups?",
        a: "Swelling clay soils across Denver and Front Range suburbs lift and settle unevenly with moisture changes, creating dips ('bellies') and offset clay pipe joints that catch debris repeatedly. A video scope pinpoints whether root-cutting suffices or trenchless pipe bursting/spot excavation is needed.",
      },
      {
        q: "What Denver Water program helps replace old lead water service lines?",
        a: "Denver Water's Lead Reduction Program actively identifies and replaces customer-owned lead service lines across older Denver neighborhoods at no direct charge to participating properties — check your address on Denver Water's map before hiring a private excavation crew.",
      },
    ],
  },
  "ny/brooklyn": {
    permitOffice: "NYC Department of Buildings (Brooklyn Borough Office)",
    waterUtility: "NYC DEP (Catskill/Delaware soft mountain water)",
    waterHardnessNote: "very soft ~1.5–3 gpg surface water, keeping scale low while aging brownstone lead, brass, and galvanized lines remain the primary water-pressure bottleneck",
    housingAndSoilNote: "19th-century brownstones, limestone row houses, and pre-war apartment buildings with steam boilers, cast-iron stacks, and shared party-wall plumbing",
    sewerNote: "aging clay and cast-iron house sewers with mandatory basement house traps and sidewalk fresh-air vents connecting to NYC DEP combined mains",
    uniqueFaqs: [
      {
        q: "Why do Brooklyn brownstones experience basement backups during heavy coastal downpours?",
        a: "Brooklyn runs on a combined storm-and-sanitary sewer network. When intense rain overwhelms street mains, water pushes backward through basement floor drains and low fixtures unless protected by a properly serviced backwater valve and cleared main house trap.",
      },
      {
        q: "What should Brooklyn property owners check before hiring a plumber for gas or boiler work?",
        a: "Verify an active NYC DOB Licensed Master Plumber (LMP) credential — National Grid will not restore a locked gas meter or approve Local Law 152 gas repairs without an LMP filing and DOB pressure-test sign-off.",
      },
    ],
  },
  "ny/queens": {
    permitOffice: "NYC Department of Buildings (Queens Borough Office)",
    waterUtility: "NYC DEP (Catskill/Delaware supply)",
    waterHardnessNote: "soft ~1.5–3 gpg surface water, though older Queens 1- and 2-family homes frequently need brass/galvanized branch replacements to restore upper-floor pressure",
    housingAndSoilNote: "attached brick row homes, Tudor semi-detached houses, and basement apartments vulnerable to flash-flooding sewer surcharges",
    sewerNote: "combined sewers across Astoria, Flushing, Jamaica, and Bayside requiring tree-root clearing and backwater check valves on basement plumbing",
    uniqueFaqs: [
      {
        q: "How can Queens homeowners prevent flash-flood basement sewage backups?",
        a: "Following severe cloudburst storms in Queens, NYC DOB Licensed Master Plumbers frequently install backwater check valves on basement branch drains or upgrade lower-level bathrooms to sealed sewage ejector pump systems that pump waste overhead above street flood grade.",
      },
      {
        q: "Does Queens require a NYC DOB Licensed Master Plumber for water main or gas repairs?",
        a: "Yes — Queens falls under NYC DOB and NYC DEP jurisdiction, meaning water service main replacements, sewer curb connections, and Con Edison/National Grid gas restorations must be permitted and signed off by a NYC Licensed Master Plumber.",
      },
    ],
  },
  "ca/riverside": {
    permitOffice: "City of Riverside Building & Safety Division",
    waterUtility: "Riverside Public Utilities (local groundwater basins)",
    waterHardnessNote: "very hard Inland Empire groundwater (12–18+ gpg), causing rapid calcium crust on faucets, tankless exchangers, and slab-routed hot water lines",
    housingAndSoilNote: "slab-on-grade ranch and two-story tract homes built from the 1960s–2000s with high municipal pressure zones and under-slab copper piping",
    sewerNote: "root-invaded clay laterals in historic downtown/Wood Streets and cast-iron drain wear in mid-century slab homes",
    uniqueFaqs: [
      {
        q: "Why do Inland Empire homes in Riverside need water softeners and annual water-heater flushes?",
        a: "Riverside groundwater carries high dissolved calcium and magnesium (often 13–18 gpg). Flushing storage tanks annually — or descaling tankless heaters every 6–9 months alongside a whole-house softener — doubles equipment lifespan.",
      },
      {
        q: "Should Riverside homeowners reroute a slab leak overhead instead of breaking concrete?",
        a: "When a 25+ year-old Riverside slab home develops its first hot-water slab leak, overhead PEX-A rerouting through the attic and walls avoids tearing up tile floors and stops repeat leaks on that corroded under-slab copper run.",
      },
    ],
  },
  "md/baltimore": {
    permitOffice: "Baltimore City Dept. of Housing & Community Development (DHCD Permits)",
    waterUtility: "Baltimore City DPW (Loch Raven, Prettyboy & Liberty reservoirs)",
    waterHardnessNote: "relatively soft surface reservoir water (~3–5 gpg), though older brick row homes still contend with galvanized supply rust and vintage lead service branches",
    housingAndSoilNote: "classic brick row houses with narrow basements, cast-iron drain stacks, radiator/hydronic heat, and shared alley sewer runs",
    sewerNote: "aging terracotta and cast-iron house sewers frequently blocked by tree roots and offset joints, with Baltimore DPW sanitary sewer backup programs",
    uniqueFaqs: [
      {
        q: "Why do older Baltimore row homes suffer slow drains and sewer odors in the basement?",
        a: "Original century-old cast-iron floor traps, rusted underground terracotta sewer laterals, and dried-out basement floor drain traps are the top culprits. A sewer camera scope confirms whether simple hydro jetting clears the line or if a collapsed section needs trenchless lining.",
      },
      {
        q: "What license do I check before hiring a plumber in Baltimore City vs. Baltimore County?",
        a: "Confirm an active Maryland State Board of Plumbing Master Plumber/Gas Fitter license (and Baltimore County local board registration if your home is in the county outside city limits).",
      },
    ],
  },
  "nv/las-vegas": {
    permitOffice: "City of Las Vegas Building & Safety / Clark County Building Dept.",
    waterUtility: "Las Vegas Valley Water District (LVVWD — Lake Mead / Colorado River)",
    waterHardnessNote: "among the hardest tap water in the US (~16–18 gpg / 280+ ppm), rapidly calcifying water heaters, reverse-osmosis filters, and angle stops",
    housingAndSoilNote: "stucco slab-on-grade homes built in rapid boom waves (including 1980s–90s Kitec/polybutylene and copper slab lines) exposed to extreme summer attic heat",
    sewerNote: "caliche desert soil shifting and palm/olive tree roots targeting yard sewer lines and cleanouts",
    uniqueFaqs: [
      {
        q: "How hard is Las Vegas water, and what does it do to tankless and tank water heaters?",
        a: "LVVWD Lake Mead water averages 16–18 grains per gallon of dissolved calcium. Without a salt-based water softener or routine flushing/descaling every 6–12 months, mineral scale insulates heating surfaces, triggers tankless error codes, and cuts tank life nearly in half.",
      },
      {
        q: "When is a Nevada NSCB C-1 plumbing license legally required in Las Vegas and Henderson?",
        a: "Any plumbing project totaling $1,000 or more (labor plus parts) — or any permitted job such as a water heater swap, PEX repipe, or gas line — requires an active Nevada State Contractors Board (NSCB) Class C-1 license.",
      },
    ],
  },
  "or/portland": {
    permitOffice: "Portland Permitting & Development (PP&D)",
    waterUtility: "Portland Water Bureau (Bull Run Watershed)",
    waterHardnessNote: "ultra-soft Pacific Northwest surface water (~0.5–1.5 gpg), producing zero hard-water scale while older galvanized pipes still rust internally from age",
    housingAndSoilNote: "1900s–1950s Craftsman bungalows and Foursquares with basement galvanized supply lines, seismic water-heater strapping, and lush landscaped yards",
    sewerNote: "aging terracotta and concrete party/side sewers heavily invaded by Douglas fir, maple, and cherry roots — often inspected prior to real-estate closing",
    uniqueFaqs: [
      {
        q: "Why do Portland homes with ultra-soft Bull Run water still need whole-house repiping?",
        a: "Even though Bull Run water causes almost no calcium scale, tens of thousands of pre-1960 Portland bungalows still run original galvanized steel pipes that rust from the inside out over 60+ years — choking shower pressure to a trickle until repiped in PEX-A or copper.",
      },
      {
        q: "What dual licenses must a Portland plumber hold under Oregon law?",
        a: "Check both the company's Oregon CCB contractor registration (active bond & insurance) AND the plumber's Oregon BCD Journeyman Plumber license before permitting water heaters, repipes, or trenchless sewer work.",
      },
    ],
  },
  "tx/san-antonio": {
    permitOffice: "San Antonio Development Services Department (DSD)",
    waterUtility: "San Antonio Water System (SAWS — Edwards Aquifer)",
    waterHardnessNote: "very hard karst limestone aquifer water (~15–18 gpg), making water softeners and frequent water-heater flushing practically mandatory",
    housingAndSoilNote: "expansive clay-soil slab homes across the North Side and older pier-and-beam neighborhoods inside Loop 410",
    sewerNote: "shifting clay soil shearing under-slab cast-iron drains and live-oak root intrusion in historic Monte Vista, Alamo Heights, and King William laterals",
    uniqueFaqs: [
      {
        q: "Why do San Antonio plumbers almost always check for a water softener during water-heater calls?",
        a: "Edwards Aquifer water flowing through SAWS pipes is famously hard (15–18 gpg of limestone calcium). Unsoftened water rapidly cakes tank bottoms with crunchy sediment (popping noises) and plugs tankless coils within a single year.",
      },
      {
        q: "Does SAWS offer water-bill leak adjustments for hidden slab or yard leaks in San Antonio?",
        a: "Yes — SAWS provides a leak adjustment program when a homeowner repairs a documented hidden underground or under-slab leak promptly and submits the TSBPE-licensed plumber's paid repair invoice.",
      },
    ],
  },
  "mo/st-louis": {
    permitOffice: "City of St. Louis Building Division / St. Louis County Dept. of Transportation & Public Works",
    waterUtility: "St. Louis Water Division & Missouri American Water (Mississippi/Missouri rivers)",
    waterHardnessNote: "moderately hard river water (~6–10 gpg) treated with chloramines, plus legacy lead service lines in pre-1940 brick neighborhoods",
    housingAndSoilNote: "historic all-brick homes, gingerbread bungalows, and full-basement colonials with vintage vitrified clay sewer laterals",
    sewerNote: "extensive tree-root intrusion in clay sewer laterals — uniquely supported by St. Louis County and many local municipalities' Sewer Lateral Repair Programs",
    uniqueFaqs: [
      {
        q: "How does the St. Louis County Sewer Lateral Repair Program work if my main sewer collapses?",
        a: "St. Louis County and most surrounding municipalities collect an annual fee on property tax bills to fund major repairs on clogged, cracked, or collapsed residential sewer laterals from the foundation to the street main. You usually pay for the initial licensed-plumber camera video, then apply to your city/county before paying for excavation out of pocket.",
      },
      {
        q: "How do I verify a St. Louis plumber since Missouri doesn't issue a statewide plumbing license?",
        a: "Verify an active City of St. Louis or St. Louis County Master Plumber license (depending on where your home sits), as both jurisdictions run strict local examination and permitting boards.",
      },
    ],
  },
  "ca/sacramento": {
    permitOffice: "City of Sacramento Community Development Department",
    waterUtility: "City of Sacramento Dept. of Utilities (American & Sacramento rivers + wells)",
    waterHardnessNote: "soft-to-moderate river water in central zones (~3–6 gpg) shifting noticeably harder (~10–14 gpg) in groundwater-supplied suburban pockets",
    housingAndSoilNote: "older Land Park/East Sac bungalows with raised crawlspaces and cast-iron drains alongside newer Natomas and Elk Grove slab homes",
    sewerNote: "dense urban tree canopy ('City of Trees') causing heavy root intrusion into vintage clay sewer laterals",
    uniqueFaqs: [
      {
        q: "Why are tree roots in sewer laterals such a big issue in Sacramento neighborhoods?",
        a: "Sacramento's celebrated mature canopy of oaks, sycamores, and elms sends moisture-seeking roots straight into mortar joints of pre-1975 clay sewer lines across East Sacramento, Midtown, Land Park, and Curtis Park. Regular camera checks and CIPP lining prevent emergency backups.",
      },
      {
        q: "Does replacing a water heater in Sacramento require a CSLB C-36 plumber and permit?",
        a: "Yes — any plumbing work over $500 in California requires a CSLB C-36 contractor, and City of Sacramento requires permits verifying seismic strapping, expansion tanks, and Title 24 compliance.",
      },
    ],
  },
  "fl/orlando": {
    permitOffice: "City of Orlando Permitting Services / Orange County Fast Track",
    waterUtility: "OUC — The Reliable One (Lower Floridan Aquifer)",
    waterHardnessNote: "moderately hard Floridan Aquifer groundwater (~7–10 gpg) with natural sulfur trace odors that react with older magnesium water-heater anode rods",
    housingAndSoilNote: "concrete slab homes across Metro Orlando including 1980s–90s subdivisions with aging polybutylene or under-slab copper water lines",
    sewerNote: "aging under-slab cast-iron pipes in pre-1975 Winter Park, College Park, and Conway homes plus sandy-soil settling",
    uniqueFaqs: [
      {
        q: "Why does hot water in some Orlando homes occasionally smell like rotten eggs?",
        a: "Floridan Aquifer groundwater contains harmless trace sulfates that react with the magnesium anode rod inside a tank water heater, creating hydrogen sulfide odor in hot water only. Swapping to a powered titanium or aluminum-zinc anode rod and flushing the tank eliminates the smell cleanly.",
      },
      {
        q: "What should Orlando homeowners ask before repiping an older slab home?",
        a: "Confirm your Florida CFC-licensed plumber pulls an Orange County or City of Orlando permit, reroutes lines overhead in PEX-A (eliminating under-slab copper or polybutylene), and clearly specifies whether drywall patching and texture are included.",
      },
    ],
  },
  "ca/san-jose": {
    permitOffice: "City of San Jose Planning, Building and Code Enforcement (PBCE)",
    waterUtility: "San Jose Water (SJW — Santa Clara Valley groundwater & imported surface water)",
    waterHardnessNote: "hard to very hard South Bay water (12–19 gpg in groundwater zones), accelerating water-heater calcium buildup and fixture scaling",
    housingAndSoilNote: "1950s–1980s Silicon Valley ranch homes (many with copper slab piping or galvanized branches) and strict Bay Area seismic & electrification standards",
    sewerNote: "older clay sewer laterals heavily targeted by street-tree roots across Willow Glen, Rose Garden, and Cambrian",
    uniqueFaqs: [
      {
        q: "Why is San Jose water noticeably harder than San Francisco's, and how does it affect plumbing?",
        a: "Unlike San Francisco's Hetch Hetchy surface water, much of San Jose relies on mineral-rich Santa Clara Valley groundwater averaging 13–19 gpg. Installing a water softener or descaling tankless heaters annually prevents scale lockouts and extends appliance life.",
      },
      {
        q: "Are heat-pump water heater rebates available when upgrading in San Jose?",
        a: "Yes — Bay Area electrification incentives (including Silicon Valley Clean Energy / San Jose Clean Energy and BayREN rebates) frequently offset thousands off heat-pump water heater installs performed by permitted CSLB C-36 plumbers.",
      },
    ],
  },
  "oh/cleveland": {
    permitOffice: "City of Cleveland Dept. of Building & Housing / Cuyahoga County suburbs",
    waterUtility: "Cleveland Water (Lake Erie)",
    waterHardnessNote: "moderately hard Lake Erie water (~7 gpg) with an active Lead Safe Cleveland / lead service line replacement effort in older neighborhoods",
    housingAndSoilNote: "century-old colonials, doubles, and bungalows with full basements, cast-iron stacks, and Lake Erie snowbelt freeze exposure",
    sewerNote: "combined storm-and-sanitary sewers overseen by NEORSD, making sewer camera checks, clay-lateral cleaning, and basement sump backups top priorities",
    uniqueFaqs: [
      {
        q: "Why do Cleveland basements frequently need both a working sump pump and sewer backwater valve?",
        a: "Older East Side and West Side Cleveland neighborhoods sit on combined storm/sanitary mains that surge during Lake Erie rainstorms and spring snowmelt. Pairing a cast-iron sump pump (with battery backup) and an accessible backwater valve keeps basements dry.",
      },
      {
        q: "How do I verify a residential plumber in Cleveland since Ohio OCILB focuses on commercial licenses?",
        a: "Confirm the plumber's City of Cleveland (or your Cuyahoga County suburb's) municipal plumbing contractor registration and Master Plumber credentials before permitting water heater or sewer work.",
      },
    ],
  },
  "pa/pittsburgh": {
    permitOffice: "Allegheny County Health Department (Plumbing Program) & Pittsburgh PLI",
    waterUtility: "Pittsburgh Water and Sewer Authority (PWSA — Allegheny River)",
    waterHardnessNote: "moderately hard river water (~6–8 gpg) with PWSA's major citywide Lead Service Line Replacement program upgrading pre-1950 residential mains",
    housingAndSoilNote: "steep hillside brick homes with wide elevation-driven water pressure swings, full stone/block basements, and vintage terra-cotta sewer traps",
    sewerNote: "steep hillside clay/terra-cotta sewers and combined ALCOSAN mains prone to root intrusion, basement backups, and mandatory dye-testing on property sales",
    uniqueFaqs: [
      {
        q: "Who enforces plumbing licenses and permits in Pittsburgh and Allegheny County?",
        a: "Unlike most of Pennsylvania, the Allegheny County Health Department (ACHD) strictly regulates plumbing across Pittsburgh and county suburbs — requiring an ACHD Registered Master Plumber for permits, sewer work, and water-heater installations.",
      },
      {
        q: "Why do Pittsburgh homes frequently need water pressure-reducing valves (PRVs) replaced?",
        a: "Pittsburgh's dramatic river-valley hills create street water pressures that regularly climb above 100–130 PSI at lower elevations. Without a healthy PRV holding indoor pressure to 55–65 PSI, fixtures drip, water heaters fail early, and pipes bang.",
      },
    ],
  },
  "tx/austin": {
    permitOffice: "City of Austin Development Services Department (DSD)",
    waterUtility: "Austin Water (Colorado River / Highland Lakes)",
    waterHardnessNote: "moderately hard lime-softened lake water (~5–7 gpg in City of Austin, jumping to 14–18+ gpg in Hill Country groundwater suburbs like Round Rock and Dripping Springs)",
    housingAndSoilNote: "Central Austin pier-and-beam bungalows with clay sewers alongside limestone/blackland-clay slab homes with attic supply piping vulnerable to winter freezes",
    sewerNote: "live-oak and cedar-elm roots breaking older cast-iron and clay yard sewers across Hyde Park, Travis Heights, and South Austin",
    uniqueFaqs: [
      {
        q: "Do Austin homeowners need a city permit just to swap out a residential water heater?",
        a: "Yes. City of Austin Development Services requires a TSBPE Responsible Master Plumber to pull a plumbing permit for tank and tankless water heater replacements — inspecting drain pan routing, expansion tank, T&P termination, and gas sediment traps.",
      },
      {
        q: "How does plumbing soil risk differ between East Austin and West Austin?",
        a: "East of I-35 sits on expansive blackland clay (causing foundation shifting, slab leaks, and sewer bellies), while West Austin sits on shallow Hill Country limestone bedrock where trenchless lining or careful rock-sawing saves major excavation cost on broken sewer lines.",
      },
    ],
  },
  "oh/cincinnati": {
    permitOffice: "City of Cincinnati Buildings & Inspections / Hamilton County Public Health",
    waterUtility: "Greater Cincinnati Water Works (GCWW — Ohio River & Great Miami Aquifer)",
    waterHardnessNote: "moderately hard to hard water (8–12 gpg) with GCWW's active lead service line replacement financing program for pre-1927 homes",
    housingAndSoilNote: "historic hillside Victorian and Tudor homes with steep elevation pressure swings, stone basements, and aging cast-iron/clay stacks",
    sewerNote: "MSD of Greater Cincinnati combined sewers with steep hillside clay laterals prone to root intrusion and heavy storm backups",
    uniqueFaqs: [
      {
        q: "How can Cincinnati homeowners get help replacing an old lead water main?",
        a: "Greater Cincinnati Water Works (GCWW) maintains an online lead-service-line lookup map and offers cost-sharing and financing options when homeowners replace private-side lead lines with copper.",
      },
      {
        q: "Why does Hamilton County Public Health inspect residential plumbing outside Cincinnati city limits?",
        a: "In suburban Hamilton County communities, Hamilton County Public Health (rather than a city hall office) issues residential plumbing permits and enforces local Master Plumber registration for water heaters, repipes, and sewer lines.",
      },
    ],
  },
  "mo/kansas-city": {
    permitOffice: "Kansas City CompassKC (City Planning & Development)",
    waterUtility: "KC Water (Missouri River — lime-softened)",
    waterHardnessNote: "moderately hard softened river water (~6–8 gpg), though winter freeze snaps and expansive clay soils drive the bulk of residential calls",
    housingAndSoilNote: "classic Brookside/Waldo brick shirtwaists and bungalows with basements alongside newer Northland and metro slab/split-level homes",
    sewerNote: "clay residential sewer laterals invaded by mature tree roots and combined-sewer surges in older core neighborhoods",
    uniqueFaqs: [
      {
        q: "What license should a Kansas City, MO plumber show since Missouri has no statewide plumbing board?",
        a: "Plumbers working inside Kansas City, MO must hold an active City of Kansas City Master Plumber certificate (and Kansas-side suburbs like Overland Park/Olathe require a separate Johnson County Contractor License).",
      },
      {
        q: "What causes sudden winter pipe bursts in Kansas City brick homes?",
        a: "Sub-zero Plains Arctic blasts freeze exterior hose bibs, uninsulated limestone basement walls, and kitchen supply lines on outer walls. Upgrading to frost-free spigots and sealing rim-joist air leaks eliminates most winter emergencies.",
      },
    ],
  },
  "in/indianapolis": {
    permitOffice: "Indianapolis Department of Business & Neighborhood Services (BNS)",
    waterUtility: "Citizens Energy Group (White River, Fall Creek & groundwater wells)",
    waterHardnessNote: "very hard Indiana limestone water (~14–18 gpg), making whole-house water softeners and routine tank flushing standard across Marion County",
    housingAndSoilNote: "historic Meridian-Kessler/Broad Ripple basements and suburban slab/crawlspace homes across Carmel, Fishers, and Greenwood",
    sewerNote: "older clay sewer laterals heavily targeted by maple/oak roots plus basement sump demands during spring Midwest downpours",
    uniqueFaqs: [
      {
        q: "Why do water softeners and tankless descaling matter so much in Indianapolis?",
        a: "Citizens Energy Group water across Indianapolis routinely measures 14–18 grains per gallon of dissolved calcium and magnesium. Unsoftened water leaves stubborn white crust on showerheads, shortens water-heater life, and triggers tankless scale lockouts.",
      },
      {
        q: "How do I verify an Indianapolis plumber's Indiana state and city credentials?",
        a: "Check for an active Indiana Plumbing Commission Plumbing Contractor ('PC') license plus Marion County / Indianapolis BNS contractor listing when permitting sewer, gas, or repiping work.",
      },
    ],
  },
  "oh/columbus": {
    permitOffice: "City of Columbus Department of Building and Zoning Services (BZS)",
    waterUtility: "Columbus Division of Water (Scioto/Big Walnut reservoirs & South Wellfield)",
    waterHardnessNote: "moderately hard municipally softened water (~7–9 gpg), with noticeable mineral buildup in un-flushed water heaters over 5–7 years",
    housingAndSoilNote: "pre-1950 German Village/Clintonville brick homes with full basements and older clay sewers alongside fast-growing Franklin County suburbs",
    sewerNote: "clay residential laterals invaded by mature shade-tree roots and spring groundwater sump loads",
    uniqueFaqs: [
      {
        q: "What local registration should a Columbus residential plumber hold?",
        a: "Inside Columbus city limits, residential plumbing contractors must hold an active City of Columbus BZS Home Improvement / Plumbing Contractor registration and pull permits for water heaters, main sewer work, and gas piping.",
      },
      {
        q: "Why do Clintonville, Bexley, and Victorian Village homes schedule preventive sewer camera scopes?",
        a: "Many pre-1960 Columbus neighborhoods still run original 4-inch or 6-inch vitrified clay sewer laterals beneath mature street trees. Catching early root intrusion with hydro jetting or CIPP lining prevents messy basement floor-drain backups.",
      },
    ],
  },
  "nc/charlotte": {
    permitOffice: "Mecklenburg County Code Enforcement (LUESA)",
    waterUtility: "Charlotte Water (Catawba River — Mountain Island Lake)",
    waterHardnessNote: "very soft river water (~1.5–3 gpg), meaning minimal lime scale though older galvanized pipes and 1980s–90s polybutylene lines still require repiping",
    housingAndSoilNote: "Piedmont red-clay crawlspace homes, historic Dilworth/Myers Park bungalows, and 1980s–90s subdivisions with legacy gray polybutylene supply piping",
    sewerNote: "dense willow oak and pine root intrusion into older clay/cast-iron yard sewers shifting in Piedmont red clay",
    uniqueFaqs: [
      {
        q: "Who handles plumbing permits and inspections in Charlotte and Mecklenburg County?",
        a: "Mecklenburg County Code Enforcement (LUESA) handles plumbing permitting and inspections across Charlotte, Matthews, Huntersville, and Cornelius — requiring an active NC State Board licensed Plumbing Contractor.",
      },
      {
        q: "Why do so many 1980s–1990s Charlotte homes get whole-house PEX repipes?",
        a: "During Charlotte's 1980s and early-1990s growth boom, gray polybutylene (PB) supply pipe was widely installed. Because PB fittings and pipe walls become brittle from municipal chlorination and fail without warning, repiping in PEX-A protects ceilings and satisfies home-sale inspections.",
      },
    ],
  },
  "va/virginia-beach": {
    permitOffice: "City of Virginia Beach Permits & Inspections",
    waterUtility: "Virginia Beach Public Utilities (Lake Gaston via Norfolk treatment)",
    waterHardnessNote: "soft-to-moderate surface water (~3–5 gpg), paired with salty Atlantic coastal humidity that corrodes exterior hose bibs, outdoor showers, and water-heater vents",
    housingAndSoilNote: "low-lying coastal slab and crawlspace homes with high water tables, 1980s–90s polybutylene lines, and hurricane storm-drainage stresses",
    sewerNote: "sandy coastal soils with high groundwater infiltration causing shifted sewer joints and slow drainage during king tides and tropical storms",
    uniqueFaqs: [
      {
        q: "How does Virginia Beach's coastal environment shorten outdoor plumbing and crawlspace pipe life?",
        a: "Salt-laden ocean air and high crawlspace humidity accelerate corrosion on exterior spigots, brass connectors, tankless exterior cabinets, and steel pipe hangers — making stainless hardware and PEX-A repiping ideal for Hampton Roads homes.",
      },
      {
        q: "What Virginia DPOR credentials should a Virginia Beach plumber carry?",
        a: "Confirm both an active Virginia DPOR Contractor license (Class A, B, or C with Plumbing specialty depending on job dollar limit) and a Master/Journeyman Tradesman certification.",
      },
    ],
  },
  "ny/bronx": {
    permitOffice: "NYC Department of Buildings (Bronx Borough Office)",
    waterUtility: "NYC DEP (Croton & Catskill/Delaware watersheds)",
    waterHardnessNote: "soft surface water (~2–4 gpg), though vintage pre-war multi-family buildings and 1- to 3-family homes frequently have rust-choked galvanized pipes",
    housingAndSoilNote: "pre-war brick apartment buildings, attached 2-family homes, and steam/hydronic boiler heating systems",
    sewerNote: "aging clay and cast-iron house drains tied into NYC DEP combined sewers with basement house traps",
    uniqueFaqs: [
      {
        q: "Does plumbing or gas work in the Bronx require a NYC DOB Licensed Master Plumber?",
        a: "Yes — any gas piping repair, Con Edison red-tag clearance, sewer curb repair, or major water-line replacement in the Bronx requires a NYC DOB Licensed Master Plumber filing permits through the Bronx Borough Office.",
      },
      {
        q: "Why do Bronx multi-family homes see winter pipe bursts and radiator/riser leaks?",
        a: "Older masonry exteriors, unheated cellar spaces, and aging steam/hot-water heating lines take heavy wear during winter cold snaps. Annual boiler and backflow/relief-valve checks before November prevent emergency shutdowns.",
      },
    ],
  },
  "wi/milwaukee": {
    permitOffice: "City of Milwaukee Department of Neighborhood Services (DNS)",
    waterUtility: "Milwaukee Water Works (Lake Michigan)",
    waterHardnessNote: "moderately hard Lake Michigan water (~7–8 gpg) with an extensive City of Milwaukee Lead Service Line Replacement program for pre-1951 homes",
    housingAndSoilNote: "classic Milwaukee bungalows, Polish flats, and duplexes with deep basements, cast-iron stacks, and sub-zero Lake Michigan winter exposure",
    sewerNote: "combined MMSD sewers in older city neighborhoods requiring basement sump pumps, backwater protection, and root-free clay laterals",
    uniqueFaqs: [
      {
        q: "How does Milwaukee's Lead Service Line Replacement program help homeowners?",
        a: "Milwaukee Water Works maintains an address-level lead service line map and coordinates subsidized or city-managed full lead-to-copper replacements when older residential water mains leak or during scheduled neighborhood replacement blocks.",
      },
      {
        q: "Why is a Wisconsin DSPS Master Plumber required for Milwaukee permits?",
        a: "Under Wisconsin SPS 381–387 plumbing code, Milwaukee DNS requires an active Wisconsin DSPS Licensed Master Plumber to pull permits and supervise water-heater swaps, sewer laterals, and basement bathroom installations.",
      },
    ],
  },
  "ri/providence": {
    permitOffice: "City of Providence Department of Inspection and Standards",
    waterUtility: "Providence Water (Scituate Reservoir)",
    waterHardnessNote: "very soft reservoir water (~1–2 gpg) with an active Providence Water private-side lead service line replacement initiative",
    housingAndSoilNote: "historic multi-family triple-deckers, Victorians, and brick mill-era neighborhoods with older brass/lead branches and steam/hydronic boilers",
    sewerNote: "combined Narragansett Bay Commission sewers where older clay house laterals and basement floor drains need tree-root clearing and backflow protection",
    uniqueFaqs: [
      {
        q: "Can Providence homeowners get financing or zero-cost replacement for an old lead water main?",
        a: "Providence Water operates one of New England's most active lead service line replacement programs — check your address with Providence Water before paying privately to replace a corroding lead or galvanized curb line.",
      },
      {
        q: "What Rhode Island license must a Providence plumber hold?",
        a: "Verify an active Rhode Island Department of Labor & Training (DLT) Master Plumber license before authorizing water heater, boiler, gas, or sewer work.",
      },
    ],
  },
  "fl/jacksonville": {
    permitOffice: "City of Jacksonville Building Inspection Division (BID — Duval County)",
    waterUtility: "JEA (Floridan Aquifer groundwater)",
    waterHardnessNote: "hard Floridan Aquifer groundwater (~12–16 gpg) with natural sulfur trace odor, scaling water heaters quickly without softening or annual flushing",
    housingAndSoilNote: "historic Riverside/San Marco pier-and-beam homes alongside expansive Duval County slab-on-grade subdivisions and Atlantic beach properties",
    sewerNote: "aging under-slab cast-iron pipes in pre-1975 homes, live-oak roots in sandy yards, and private septic-to-sewer conversion areas",
    uniqueFaqs: [
      {
        q: "Why does Jacksonville JEA water sometimes cause sulfur smells in hot water and fast tank scale?",
        a: "JEA draws from the deep Floridan Aquifer, which naturally carries 12–16 gpg calcium hardness and trace sulfates. Flushing tanks yearly, upgrading to a powered or zinc-aluminum anode rod, and adding a water softener solves both odor and scale.",
      },
      {
        q: "Does Jacksonville require permits for repiping older cast-iron or polybutylene homes?",
        a: "Yes — Duval County / City of Jacksonville BID requires a Florida-licensed CFC or locally registered plumbing contractor to pull permits and pass pressure/rough-in inspections on whole-house repipes and water heaters.",
      },
    ],
  },
  "ut/salt-lake-city": {
    permitOffice: "Salt Lake City Building Services",
    waterUtility: "Salt Lake City Department of Public Utilities (Wasatch canyon creeks & wells)",
    waterHardnessNote: "hard to very hard Wasatch water (~11–18 gpg), making salt water softeners and annual tankless descaling standard in almost every home",
    housingAndSoilNote: "historic Avenues/Sugar House brick bungalows with basement bathrooms and hillside subdivisions experiencing high static street water pressure",
    sewerNote: "mature box-elder and maple roots penetrating pre-1960 clay sewer laterals plus winter freeze bursts in crawlspaces",
    uniqueFaqs: [
      {
        q: "Why do East Bench and Avenues homes in Salt Lake City frequently blow out pressure-reducing valves?",
        a: "Steep Wasatch foothill elevation changes create static street water pressures of 95–130+ PSI in many Salt Lake neighborhoods. Checking your PRV annually keeps indoor pressure safely near 55–65 PSI and stops premature water-heater and faucet leaks.",
      },
      {
        q: "What Utah DOPL license should a Salt Lake City plumber carry?",
        a: "Confirm an active Utah DOPL S210 Plumbing Contractor license for the company and Master/Journeyman credentials for the field technician before approving permits or major installations.",
      },
    ],
  },
  "tn/nashville": {
    permitOffice: "Metro Nashville Department of Codes and Building Safety",
    waterUtility: "Metro Water Services (Cumberland River)",
    waterHardnessNote: "moderately hard limestone-basin river water (~6–9 gpg), creating steady tank sediment over 5–7 years",
    housingAndSoilNote: "fast-growing infill homes, historic East Nashville/12South crawlspace bungalows, and shallow limestone bedrock yards",
    sewerNote: "mature hardwood roots breaking clay laterals in older Metro neighborhoods plus shallow bedrock complicating open-trench sewer digging",
    uniqueFaqs: [
      {
        q: "Why is trenchless sewer repair especially cost-effective in Nashville's limestone soil?",
        a: "Much of Davidson County sits over shallow limestone bedrock — digging a deep open sewer trench often requires expensive rock-hammering equipment. Where the existing pipe still holds grade, CIPP epoxy lining rehabilitates the line in a day without blasting bedrock or tearing out landscaping.",
      },
      {
        q: "Do plumbers in Metro Nashville need a local Metropolitan Master Plumber license?",
        a: "Yes — Metro Nashville Codes requires locally registered Metro Master Plumbers (and Tennessee state CMC-A contractor licensing for projects $25,000+) to pull permits for water heaters, gas lines, and sewer repairs.",
      },
    ],
  },
  "va/richmond": {
    permitOffice: "City of Richmond Permits & Inspections (and Henrico/Chesterfield counties)",
    waterUtility: "Richmond Department of Public Utilities (James River)",
    waterHardnessNote: "soft-to-moderate James River surface water (~3–5 gpg), though Fan District and Church Hill homes still contend with galvanized supply rust and lead service lines",
    housingAndSoilNote: "historic Fan/Museum District brick row homes with full basements and older radiators alongside suburban 1980s–90s Henrico/Chesterfield homes with polybutylene pipes",
    sewerNote: "combined storm-and-sanitary sewers in central Richmond with aging terracotta laterals invaded by mature magnolia and oak roots",
    uniqueFaqs: [
      {
        q: "What plumbing checks matter most in historic Fan District and Church Hill homes in Richmond?",
        a: "Pre-1940 Richmond townhomes frequently retain corroded galvanized branch lines (causing weak upstairs shower pressure), original terracotta street sewers vulnerable to roots, and legacy lead water mains eligible for Richmond DPU replacement inventory checks.",
      },
      {
        q: "Does Henrico or Chesterfield County require permits for polybutylene repipes and water heaters?",
        a: "Yes — under the Virginia Uniform Statewide Building Code, Richmond City, Henrico, and Chesterfield all require DPOR-licensed plumbers to permit water heaters, gas piping, and whole-house PEX repipes.",
      },
    ],
  },
  "tn/memphis": {
    permitOffice: "Memphis & Shelby County Division of Planning & Development (Code Enforcement)",
    waterUtility: "Memphis Light, Gas and Water — MLGW (Memphis Sand Aquifer)",
    waterHardnessNote: "exceptionally soft, naturally filtered artesian aquifer water (~2–3 gpg), meaning minimal scale while older cast-iron drains and winter freeze bursts cause most emergencies",
    housingAndSoilNote: "Midtown/East Memphis crawlspace and slab homes with exposed under-floor piping vulnerable to sudden Mid-South Arctic cold snaps",
    sewerNote: "clay and cast-iron yard sewers invaded by mature oak and crepe myrtle roots across older Shelby County neighborhoods",
    uniqueFaqs: [
      {
        q: "Why do Memphis homes experience massive spikes in burst-pipe calls during brief winter freezes?",
        a: "Because Memphis enjoys mild winters most of the year, many homes have minimally insulated crawlspace lines, garage water heaters, and non-frost-proof hose bibs. When a sharp sub-20°F Arctic front hits Shelby County, pipes burst rapidly unless insulated and dripped.",
      },
      {
        q: "What plumbing license applies inside Memphis and Shelby County?",
        a: "Verify an active Shelby County / Memphis Master Plumber license (plus Tennessee state CMC-A contractor licensing for larger $25,000+ contracts) before authorizing permitted gas, sewer, or water-heater work.",
      },
    ],
  },
  "nc/raleigh": {
    permitOffice: "City of Raleigh Planning & Development / Wake County Inspections",
    waterUtility: "Raleigh Water (Falls Lake & Lake Benson)",
    waterHardnessNote: "soft surface water (~2–3 gpg), keeping water-heater calcium buildup low while red clay shifting and 1980s–90s polybutylene repipes drive residential demand",
    housingAndSoilNote: "crawlspace homes across Wake County (Cary, Apex, Wake Forest, Raleigh) plus older Inside-the-Beltline neighborhoods with mature oak roots",
    sewerNote: "Piedmont clay soil movement and tree-root intrusion in pre-1980 ITB sewer laterals plus crawlspace vapor/drainage management",
    uniqueFaqs: [
      {
        q: "Are permits required in Raleigh and Wake County for gas grill lines, tankless heaters, and repipes?",
        a: "Yes — City of Raleigh and Wake County Inspections require an NC-licensed Plumbing Contractor to pull permits and pass pressure/vent inspections on tankless upgrades, gas lines, and whole-house PEX repiping.",
      },
      {
        q: "Why do many 1980s–1990s Raleigh and Cary homeowners proactively repipe in PEX-A?",
        a: "Polybutylene (gray plastic) piping installed widely during the Triangle's 1980s–early 1990s boom develops brittle micro-fractures from municipal chloramines. Proactive PEX-A repiping eliminates sudden ceiling floods and boosts resale confidence.",
      },
    ],
  },
  "la/new-orleans": {
    permitOffice: "City of New Orleans Department of Safety and Permits",
    waterUtility: "Sewerage and Water Board of New Orleans (SWBNO — Mississippi River)",
    waterHardnessNote: "moderately hard river water (~7–9 gpg) paired with high Gulf humidity and variable street pressure events",
    housingAndSoilNote: "historic raised pier-and-beam shotgun houses, camelbacks, and Creole cottages with exposed under-house plumbing plus slab homes in Lakeview/Metairie",
    sewerNote: "severe alluvial soil subsidence causing sunken sewer bellies, cracked terracotta house drains, and separated pipe joints under yards and slabs",
    uniqueFaqs: [
      {
        q: "Why are sunken sewer 'bellies' and exposed freeze bursts so common in New Orleans?",
        a: "New Orleans' soft delta soils continuously subside, pulling buried clay and PVC sewer laterals out of downhill slope into chronic sags that trap solids. Meanwhile, raised pier-and-beam cottages leave bare supply lines exposed to wind chill during rare freezes unless wrapped in thick closed-cell insulation.",
      },
      {
        q: "What credentials must a New Orleans plumber carry for gas and sewer permits?",
        a: "Verify a statewide SPBLA Master Plumber (and Master Gas Fitter for gas work) license plus City of New Orleans Safety & Permits registration before pulling permits or scheduling Entergy gas turn-on tests.",
      },
    ],
  },
  "ky/louisville": {
    permitOffice: "Kentucky DHBC Division of Plumbing (Jefferson County Inspectors)",
    waterUtility: "Louisville Water Company (Ohio River — riverbank filtration)",
    waterHardnessNote: "moderately hard to hard water (~8–10 gpg) that builds steady tank sediment unless flushed yearly",
    housingAndSoilNote: "historic Highlands, Old Louisville, and Crescent Hill brick homes with basements, cast-iron stacks, and vintage clay sewers",
    sewerNote: "MSD combined sewers across older Louisville neighborhoods where tree roots and heavy rainstorms make backwater valves and sump backups vital",
    uniqueFaqs: [
      {
        q: "Who inspects residential plumbing permits in Louisville and Jefferson County?",
        a: "Under Kentucky law, the Kentucky DHBC Division of Plumbing enforces the strict Kentucky State Plumbing Code across Jefferson County — requiring a licensed Kentucky Master Plumber to pull state permits for water heaters, sewer work, and fixture changes.",
      },
      {
        q: "Why do older Highlands and St. Matthews homes frequently schedule sewer camera scopes?",
        a: "Century-old shade trees and original clay sewer laterals tied into Louisville MSD mains make root intrusion the #1 cause of recurring basement floor-drain backups.",
      },
    ],
  },
  "ok/oklahoma-city": {
    permitOffice: "City of Oklahoma City Development Services",
    waterUtility: "Oklahoma City Utilities Department (Lakes Hefner, Overholser & Atoka)",
    waterHardnessNote: "hard water (~9–14 gpg depending on lake blend), accelerating tank sediment knocking and mineral-crusted shutoff valves",
    housingAndSoilNote: "concrete slab-on-grade homes built directly on expansive central Oklahoma red clay, plus historic Mesta Park/Crown Heights pier-and-beam homes",
    sewerNote: "seasonal clay soil heaving fracturing under-slab cast-iron drains and copper hot-water lines",
    uniqueFaqs: [
      {
        q: "Why do Oklahoma City homes experience frequent slab leaks after dry summers or wet springs?",
        a: "Central Oklahoma's expansive red clay swells when saturated and shrinks during drought, shifting concrete slabs slightly and stressing rigid under-slab copper supply lines and cast-iron drains. Non-invasive acoustic detection pinpoints leaks before breaking floors or rerouting overhead in PEX.",
      },
      {
        q: "What Oklahoma license should an Oklahoma City plumber hold?",
        a: "Confirm an active Oklahoma Construction Industries Board (CIB) Plumbing Contractor license and verify City of Oklahoma City permit coverage for water heaters, gas tests (ONG green tags), and sewer replacements.",
      },
    ],
  },
  "ct/bridgeport": {
    permitOffice: "City of Bridgeport Building Department",
    waterUtility: "Aquarion Water Company (Fairfield County reservoirs & wells)",
    waterHardnessNote: "soft-to-moderate surface water (~3–6 gpg), while older coastal multi-family homes face winter freeze bursts and galvanized pipe corrosion",
    housingAndSoilNote: "pre-1950 multi-family colonials and coastal Fairfield County homes with steam/hydronic heating boilers and cast-iron stacks",
    sewerNote: "older combined sewer segments and aging clay street laterals subject to Long Island Sound storm surges and tree roots",
    uniqueFaqs: [
      {
        q: "What Connecticut DCP license must a Bridgeport plumber hold to pull permits?",
        a: "Only a Connecticut P-1 Unlimited Plumbing Contractor license holder (registered with Connecticut DCP) can legally contract directly with homeowners and pull Bridgeport building permits for water heaters, boilers, or gas piping.",
      },
      {
        q: "Why do coastal Bridgeport and Fairfield County basements need reliable sump and check-valve protection?",
        a: "Heavy coastal nor'easters and high seasonal tides saturate low-lying soils and surcharge older neighborhood drains, making cast-iron primary sump pumps with battery backups essential.",
      },
    ],
  },
  "ny/buffalo": {
    permitOffice: "City of Buffalo Department of Permit & Inspection Services",
    waterUtility: "Buffalo Water (Lake Erie)",
    waterHardnessNote: "moderately hard Lake Erie water (~7 gpg) with an active city Lead Service Line Replacement initiative in pre-1950 neighborhoods",
    housingAndSoilNote: "early-1900s double homes, Victorians, and Craftsman bungalows with deep basements, hydronic radiators, and heavy lake-effect snow freeze risk",
    sewerNote: "Buffalo Sewer Authority combined storm-and-sanitary mains prone to heavy snowmelt/rain surcharges and clay lateral root blockages",
    uniqueFaqs: [
      {
        q: "How do Buffalo homeowners protect plumbing during brutal lake-effect blizzards?",
        a: "Extreme wind chills drive sub-zero air into uninsulated basement rim joists, side-porch stacks, and exterior hose bibs. Installing properly pitched frost-free spigots, sealing foundation sill boxes, and testing sump pumps before March snowmelt prevents thousands in flood damage.",
      },
      {
        q: "Who licenses Master Plumbers in the City of Buffalo?",
        a: "Because New York licenses plumbers municipally, plumbers performing permitted work inside Buffalo must hold an active City of Buffalo Examining Board of Plumbers Master Plumber license.",
      },
    ],
  },
  "tx/fort-worth": {
    permitOffice: "City of Fort Worth Development Services",
    waterUtility: "Fort Worth Water Department (surface lakes — Eagle Mountain, Benbrook, Cedar Creek)",
    waterHardnessNote: "moderately hard lake water (~7–9 gpg) that builds steady water-heater scale over 5–7 years",
    housingAndSoilNote: "concrete slab homes across Tarrant County sitting over expansive clay soils plus historic Fairmount/Arlington Heights pier-and-beam bungalows",
    sewerNote: "foundation shifting shearing under-slab cast-iron drains and mature tree roots entering older yard laterals",
    uniqueFaqs: [
      {
        q: "Does Fort Worth require a permit and TSBPE Master Plumber for water heaters and gas pressure tests?",
        a: "Yes — City of Fort Worth Development Services requires a TSBPE Responsible Master Plumber to permit water heater replacements, slab-leak reroutes, and gas pressure tests (required for Atmos Energy gas-meter turn-on).",
      },
      {
        q: "Why do Fort Worth homes with attic water heaters need pan alarms and freeze protection?",
        a: "Many Tarrant County homes place tank water heaters in attics above bedrooms or hallways. Adding an automatic water-heater shutoff valve/pan alarm and insulating attic supply pipes prevents catastrophic ceiling collapses during leaks or winter freezes.",
      },
    ],
  },
  "ct/hartford": {
    permitOffice: "City of Hartford Licenses & Inspections",
    waterUtility: "MDC — Metropolitan District Commission (Barkhamsted & Nepaug reservoirs)",
    waterHardnessNote: "very soft reservoir water (~1–2 gpg), reducing lime scale while older New England galvanized/brass pipes still restrict flow over decades",
    housingAndSoilNote: "century-old multi-family homes, brick townhouses, and historic colonials with cast-iron stacks and winter hydronic/steam boilers",
    sewerNote: "MDC combined sewers undergoing long-term separation, with older clay house laterals prone to root intrusion and basement backups",
    uniqueFaqs: [
      {
        q: "Does MDC or the homeowner own the sewer lateral between a Hartford house and the street?",
        a: "In Hartford and MDC member towns, homeowners maintain the private building sewer from the foundation to the street property line/curb connection — making camera video scopes vital before digging.",
      },
      {
        q: "What license should I verify before hiring a plumber in Greater Hartford?",
        a: "Confirm a Connecticut DCP P-1 Plumbing Contractor license (and S-1/B-1 heating/gas licensing where applicable) via Connecticut eLicense before signing repair or boiler quotes.",
      },
    ],
  },
  "az/tucson": {
    permitOffice: "City of Tucson Planning & Development Services (PDSD)",
    waterUtility: "Tucson Water (recharged Colorado River CAP & local aquifer groundwater)",
    waterHardnessNote: "hard to very hard desert water (~12–18 gpg), calcifying water heaters, swamp-cooler lines, and shower cartridges rapidly",
    housingAndSoilNote: "mid-century masonry/stucco slab homes with under-slab copper water lines, rooftop evaporative coolers, and desert freeze-snap exposure",
    sewerNote: "older Orangeburg and clay sewer laterals in mid-century central Tucson neighborhoods heavily invaded by mesquite and palo verde roots",
    uniqueFaqs: [
      {
        q: "Why do many 1950s–1970s central Tucson homes still run into collapsed Orangeburg sewer pipes?",
        a: "During post-war Tucson construction booms, pitch-impregnated wood-fiber pipe (Orangeburg) was widely buried as sewer laterals. After 50+ years in desert soil, Orangeburg blisters, flattens oval, and collapses — easily spotted on a sewer camera scope and permanently fixed via pipe bursting or trenching.",
      },
      {
        q: "How does Tucson's desert climate cause surprise pipe leaks in both summer and winter?",
        a: "Hard 15+ gpg mineral water accelerates under-slab copper pinholes and tank scale year-round, while brief desert night freezes (24°F–28°F) split uninsulated outdoor backflow preventers and evaporative-cooler supply lines.",
      },
    ],
  },
  "ne/omaha": {
    permitOffice: "City of Omaha Permits and Inspections Division",
    waterUtility: "Metropolitan Utilities District (MUD — Missouri & Platte rivers)",
    waterHardnessNote: "hard river/wellfield water (~10–14 gpg), requiring water softeners or regular tank flushing to keep heaters efficient",
    housingAndSoilNote: "full-basement Midwest homes across Dundee, Benson, and West Omaha facing sub-zero winter cold snaps and spring storm runoff",
    sewerNote: "older East Omaha combined sewers and clay yard laterals vulnerable to root intrusion and spring basement backups",
    uniqueFaqs: [
      {
        q: "How do Omaha homeowners check a plumber's license since Nebraska licenses locally?",
        a: "Plumbers operating in Omaha must hold an active City of Omaha Master Plumber license and municipal bond through the Permits & Inspections Division — always verify Omaha city licensing before permitting water heater, gas (MUD), or sewer work.",
      },
      {
        q: "What causes basement plumbing emergencies in Omaha each spring and winter?",
        a: "Winter Arctic fronts freeze exterior spigots and rim-joist lines, while rapid spring thaws and Plains thunderstorms test basement sump pumps and older clay sewer laterals.",
      },
    ],
  },
  "tx/el-paso": {
    permitOffice: "City of El Paso Planning & Inspections",
    waterUtility: "El Paso Water (Rio Grande surface water + Hueco/Mesilla Bolson aquifers)",
    waterHardnessNote: "very hard desert groundwater blend (~12–18 gpg), accelerating calcium deposits in evaporative coolers, water heaters, and tankless coils",
    housingAndSoilNote: "stucco slab homes with rooftop swamp coolers, exterior water risers exposed to Chihuahuan Desert night freezes, and older galvanized lines in central El Paso",
    sewerNote: "desert soil settling and tree roots targeting older clay and cast-iron laterals across Sunset Heights, Kern Place, and Central El Paso",
    uniqueFaqs: [
      {
        q: "Why do El Paso plumbers see a rush of leak calls every spring and late fall?",
        a: "Switching rooftop evaporative coolers (swamp coolers) on in spring and draining/winterizing their water lines before November Chihuahuan Desert freezes routinely uncovers split copper risers, corroded bleed lines, and calcium-seized shutoff valves.",
      },
      {
        q: "Does El Paso enforce Texas TSBPE Master Plumber licensing on residential jobs?",
        a: "Yes — all residential plumbing and Texas Gas Service pressure-test repairs in El Paso require a TSBPE-licensed Responsible Master Plumber pulling City of El Paso permits.",
      },
    ],
  },
  "hi/honolulu": {
    permitOffice: "Honolulu Department of Planning and Permitting (DPP)",
    waterUtility: "Honolulu Board of Water Supply (BWS — Oahu volcanic basalt aquifers)",
    waterHardnessNote: "naturally soft-to-moderate volcanic groundwater (~4–6 gpg), while constant tropical salt air severely corrodes exterior valves, hangers, and water-heater cabinets",
    housingAndSoilNote: "single-wall plantation homes, coastal condos, and hillside properties featuring rooftop solar thermal water heaters and steep elevation pressure zones",
    sewerNote: "tropical root systems (banyan, monkeypod, plumeria) aggressively infiltrating older clay and cast-iron Oahu sewer laterals",
    uniqueFaqs: [
      {
        q: "Why do Honolulu homeowners need plumbers experienced with solar thermal water heaters?",
        a: "Hawaii mandates solar water heating on most new single-family homes, and thousands of Oahu houses rely on rooftop solar collector panels tied to 80- or 120-gallon storage tanks. Servicing leaking rooftop loops, differential controllers, and anti-scald mixing valves requires specialized solar-plumbing experience.",
      },
      {
        q: "What Hawaii DCCA licenses should a Honolulu plumber hold?",
        a: "Confirm both the company's Hawaii C-37 Plumbing Contractor license and the individual plumber's active Hawaii Journey Worker or Master Plumber license on DCCA's PVL lookup.",
      },
    ],
  },
  "tx/mcallen": {
    permitOffice: "City of McAllen Building Permits & Inspections",
    waterUtility: "McAllen Public Utility (Rio Grande surface water)",
    waterHardnessNote: "very hard Rio Grande mineral water (~14–18 gpg), driving rapid tank scale, mineral-clogged aerators, and short water-heater life",
    housingAndSoilNote: "slab-on-grade Rio Grande Valley homes over expansive clay soils with uninsulated outdoor piping vulnerable during rare South Texas freezes",
    sewerNote: "clay soil shifting and warm-climate tree roots stressing older cast-iron and PVC yard sewer laterals",
    uniqueFaqs: [
      {
        q: "Why do Rio Grande Valley water heaters in McAllen scale up so quickly?",
        a: "Rio Grande surface water carries heavy dissolved calcium and mineral solids (often 14–18 gpg). Installing a whole-house water softener and flushing storage tanks annually prevents popping noises, clogged hot lines, and premature burnout.",
      },
      {
        q: "Are TSBPE licenses required for plumbers working in McAllen and Hidalgo County?",
        a: "Yes — Texas law requires a TSBPE Responsible Master Plumber license and City of McAllen plumbing permits for water heater replacements, gas-line tests, and sewer lateral replacements.",
      },
    ],
  },
  "nm/albuquerque": {
    permitOffice: "City of Albuquerque Planning Department (Building Safety)",
    waterUtility: "Albuquerque Bernalillo County Water Utility Authority (ABCWUA — San Juan-Chama & aquifer)",
    waterHardnessNote: "hard alkaline high-desert water (~9–14 gpg), accelerating scale in tankless heaters, swamp coolers, and shower valves",
    housingAndSoilNote: "adobe/stucco slab homes with rooftop evaporative coolers, aging galvanized/polybutylene branches in older Heights/Valley homes, and 40°F diurnal freeze swings",
    sewerNote: "cottonwood and elm roots breaking older clay laterals in North/South Valley and Nob Hill neighborhoods",
    uniqueFaqs: [
      {
        q: "Why do Albuquerque homes built in the 1970s–1990s frequently schedule whole-house repiping?",
        a: "Many Albuquerque neighborhoods (especially Northeast Heights and Rio Rancho) contain aging galvanized steel or gray polybutylene supply lines — combined with high-desert alkaline water and wide winter night freezes that cause recurring leaks until upgraded to PEX-A.",
      },
      {
        q: "What New Mexico CID license should an Albuquerque plumber carry?",
        a: "Confirm an active New Mexico Construction Industries Division (CID) MM-1 Plumbing or MM-98 Mechanical Contractor license and Journeyman Plumber (JP) certification before permitting major work.",
      },
    ],
  },
  "al/birmingham": {
    permitOffice: "City of Birmingham Planning, Engineering & Permits / Jefferson County",
    waterUtility: "Birmingham Water Works Board (Cahaba River & Lake Purdy)",
    waterHardnessNote: "moderately hard limestone-influenced surface water (~5–8 gpg), with hilly terrain creating high street water pressure in valley neighborhoods",
    housingAndSoilNote: "historic Highland Park/Homewood/Mountain Brook crawlspace homes with aging cast-iron stacks and expansive red clay yards",
    sewerNote: "Jefferson County sanitary sewer laterals heavily impacted by red-clay shifting, oak/sweetgum tree roots, and hilly slope grade issues",
    uniqueFaqs: [
      {
        q: "Why do homes in Birmingham's hilly neighborhoods frequently need pressure-reducing valves (PRVs)?",
        a: "Elevation drops across Red Mountain, Shades Mountain, and valley corridors create street water pressures well over 90–110 PSI. Replacing a worn PRV prevents banging pipes, weeping T&P valves, and premature fixture leaks.",
      },
      {
        q: "How do I verify a Birmingham plumber under Alabama law?",
        a: "Look up their statewide Master Plumber / Master Gas Fitter certification through the Alabama Plumbers & Gas Fitters Examining Board (PGFB) before approving repairs or permits.",
      },
    ],
  },
  "fl/sarasota": {
    permitOffice: "City of Sarasota Building Department / Sarasota County Planning & Development",
    waterUtility: "City of Sarasota Utilities & Sarasota County (reverse-osmosis softened groundwater + Peace River)",
    waterHardnessNote: "treated to moderate hardness in municipal RO zones while private-well and coastal properties contend with hard limestone minerals and severe Gulf salt-air corrosion",
    housingAndSoilNote: "1950s–1980s concrete slab ranch homes and barrier-island condos (Siesta Key, Longboat Key) with aging cast-iron drains and high coastal water tables",
    sewerNote: "deteriorating pre-1975 under-slab cast-iron sewer lines rusting from Florida's sandy high-water-table soil",
    uniqueFaqs: [
      {
        q: "Why are cast-iron drain inspections critical when buying an older Sarasota ranch home?",
        a: "Thousands of Sarasota homes built prior to 1975 sit on concrete slabs over original cast-iron drain lines now past their 50-year lifespan. A sewer camera inspection catches bottom-wall channeling early so you can budget for CIPP epoxy lining or tunneling before a backup ruins flooring.",
      },
      {
        q: "Do Sarasota County and Siesta Key require permits for water heaters and whole-house repipes?",
        a: "Yes — Florida CFC-licensed plumbers must pull permits through the City of Sarasota or Sarasota County for water heater installs, overhead PEX repipes, and backflow preventer testing.",
      },
    ],
  },
  "oh/dayton": {
    permitOffice: "City of Dayton Building Services / Montgomery County Building Regulations",
    waterUtility: "City of Dayton Water (Great Miami Buried Valley Aquifer — lime-softened)",
    waterHardnessNote: "aquifer water municipally softened to ~8–9 gpg (higher in surrounding unsoftened well suburbs), making water-heater flushing important",
    housingAndSoilNote: "historic Oakwood/Kettering/Dayton full-basement homes with vintage clay sewer laterals and Midwest winter freeze exposure",
    sewerNote: "aging clay residential sewer lines frequently blocked by mature maple roots and heavy spring groundwater sump demand",
    uniqueFaqs: [
      {
        q: "Who inspects residential plumbing permits in Dayton vs. suburban Montgomery County?",
        a: "Inside Dayton city limits, City of Dayton Building Services oversees permits; in many surrounding Montgomery County townships, Montgomery County Building Regulations or Public Health handles water heater, repipe, and sewer inspections.",
      },
      {
        q: "What causes recurring basement floor-drain backups in older Kettering, Oakwood, and Dayton homes?",
        a: "Mature neighborhood shade trees infiltrating 60- to 90-year-old clay sewer joints are the #1 culprit. Mechanical root cutting followed by a video camera inspection determines whether annual maintenance or trenchless lining makes more sense.",
      },
    ],
  },
  "ny/rochester": {
    permitOffice: "City of Rochester Bureau of Buildings & Zoning",
    waterUtility: "Rochester Water Bureau (Hemlock & Canadice Finger Lakes) & Monroe County Water Authority (Lake Ontario)",
    waterHardnessNote: "moderately soft-to-moderate lake water (~5–7 gpg), with active Rochester lead service line replacements in pre-1950 housing",
    housingAndSoilNote: "century-old Park Ave/South Wedge/19th Ward colonials and doubles with deep stone basements, hydronic boilers, and harsh lake-effect winter freezes",
    sewerNote: "older combined sewers and clay house laterals affected by tree roots and heavy spring snowmelt sump volume",
    uniqueFaqs: [
      {
        q: "How do I verify a Master Plumber in Rochester and Monroe County?",
        a: "Inside the City of Rochester, plumbers pulling permits must hold an active City of Rochester Master Plumber license through the Examining Board of Plumbers; suburban Monroe County towns also verify local registration.",
      },
      {
        q: "What winter plumbing upgrades protect Rochester homes from sub-zero freeze bursts?",
        a: "Upgrading old exterior sillcocks to 10- or 12-inch frost-free valves, insulating cellar rim joists around kitchen stacks, and pairing basement sump pumps with battery backups for winter-storm power outages prevent major damage.",
      },
    ],
  },
  "ca/fresno": {
    permitOffice: "City of Fresno Planning & Development (Building & Safety)",
    waterUtility: "City of Fresno Water Division (Kings/San Joaquin surface water + groundwater wells)",
    waterHardnessNote: "hard Central Valley groundwater blend (~9–15 gpg depending on season and neighborhood), building mineral scale in water heaters and evaporative coolers",
    housingAndSoilNote: "mid-century ranch homes and newer North Fresno slab subdivisions exposed to 105°F+ summer attic heat and occasional Central Valley radiation frosts",
    sewerNote: "mature tree roots entering older clay laterals in Tower District, Fig Garden, and Sunnyside neighborhoods",
    uniqueFaqs: [
      {
        q: "Why do Fresno homes in Fig Garden and Tower District experience recurring main-drain clogs?",
        a: "Historic Fresno neighborhoods feature lush mature trees planted right above vintage 4-inch clay sewer laterals. Hydro jetting clears dense root mats cleanly, and a follow-up camera video shows whether CIPP pipe lining can permanently seal the joints.",
      },
      {
        q: "What California license and permit rules apply to Fresno water heater or repipe jobs?",
        a: "Any plumbing work over $500 requires a CSLB Class C-36 Plumbing Contractor license, and City of Fresno Building & Safety requires permits verifying seismic strapping, expansion tanks, and Title 24 compliance.",
      },
    ],
  },
};

export function getMetroLocalProfile(stateCode: string, citySlug: string): MetroLocalProfile | undefined {
  return METRO_LOCAL_PROFILES[`${stateCode.toLowerCase()}/${citySlug}`];
}
