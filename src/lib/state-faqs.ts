import type { FaqItem } from "@/lib/service-guide-faqs";
import { getStatePlumbingGuide } from "@/lib/state-plumbing-guides";
import { fmt } from "@/lib/format";

interface StateFaqProfile {
  codeStandard: string;
  licensingNuance: string;
  localHazardQ: string;
  localHazardA: string;
  costDetail: string;
  permitSpecificQ: string;
  permitSpecificA: string;
}

/**
 * Genuine, state-specific plumbing regulatory, code, water-quality, soil, and climate details
 * for all 50 US states + District of Columbia.
 */
const STATE_FAQ_PROFILES: Record<string, StateFaqProfile> = {
  AL: {
    codeStandard: "International Plumbing Code (IPC) enforced via local municipal and county building departments",
    licensingNuance:
      "Alabama requires statewide certification through the Alabama Plumbers & Gas Fitters Examining Board (PGFB). Every company performing plumbing or fuel-gas piping must operate under a certified Master Plumber or Master Gas Fitter and carry active state registration — not just a city business privilege license.",
    localHazardQ: "Why do Alabama homes see frequent sewer root intrusion and shifting outdoor water lines?",
    localHazardA:
      "Heavy red clay soils across central and northern Alabama swell during wet springs and shrink during late-summer droughts, cracking older clay and cast-iron sewer joints. Combined with aggressive pine, oak, and sweetgum roots — plus humid coastal air near Mobile and Baldwin County — annual camera inspections on pre-1985 lines save thousands.",
    costDetail:
      "Service plumbers in Alabama generally charge $75–$135/hr on weekdays (or $175–$375 flat rate for standard drain clearings and fixture rebuilds), with metro Birmingham, Huntsville, and coastal resort areas sitting near the top of the range.",
    permitSpecificQ: "Which residential plumbing projects require a permit and inspection in Alabama?",
    permitSpecificA:
      "While snaking a clog or replacing a faucet cartridge does not require a permit, Alabama cities and counties typically require plumbing and gas permits for water heater replacements, gas-line pressure tests, whole-house repiping, sewer lateral repairs, and new bathroom rough-ins.",
  },
  AK: {
    codeStandard: "Uniform Plumbing Code (UPC) with Alaska state freeze-protection amendments",
    licensingNuance:
      "Plumbers working in Alaska must hold a statewide Plumber Journeyman Certificate of Fitness from the Alaska Department of Labor Mechanical Inspection section, alongside an Alaska Specialty or Mechanical Contractor registration and surety bond.",
    localHazardQ: "What cold-weather plumbing protections matter most for homes in Alaska?",
    localHazardA:
      "Prolonged sub-zero temperatures and permafrost/deep frost heave require heat-traced water lines, insulated utilidors or conditioned crawlspaces, glycol-protected hydronic baseboard boilers, and freeze-proof frost-free sillcocks. Even a brief boiler or furnace outage in January can freeze perimeter supply piping within hours.",
    costDetail:
      "Because of specialized Arctic logistics, hydronic heating expertise, and high operating costs, Alaska plumbers typically run $110–$185/hr in Anchorage, Fairbanks, and Juneau, with emergency winter freeze-thaw calls often starting at $250–$500+.",
    permitSpecificQ: "Do boiler swaps and underground water lines require inspections in Alaska?",
    permitSpecificA:
      "Yes — municipalities such as the Municipality of Anchorage and Fairbanks North Star Borough require mechanical/plumbing permits for hydronic boiler replacements, water heaters, gas piping, and buried water/sewer ties to verify frost-depth burial and combustion safety.",
  },
  AZ: {
    codeStandard: "Uniform Plumbing Code (UPC) or IPC depending on the Arizona municipality (e.g., Phoenix adopts UPC/IPC local amendments)",
    licensingNuance:
      "Under Arizona's handyman exemption, any plumbing job totaling more than $1,000 (labor plus materials) — or any job requiring a municipal permit regardless of price — legally requires an active Arizona Registrar of Contractors (ROC) CR-37 or R-37 Plumbing license.",
    localHazardQ: "How does Arizona's extreme hard water affect water heaters and copper slab pipes?",
    localHazardA:
      "Water supplies across Phoenix, Tucson, and the East Valley regularly measure 14 to 22+ grains per gallon (gpg) of dissolved calcium and magnesium. Unsoftened Arizona water cuts traditional tank water heater lifespan to 6–8 years, plugs tankless heat exchangers within 12 months, and accelerates pinhole leaks in under-slab copper hot lines.",
    costDetail:
      "Licensed Arizona plumbing companies typically run $85–$155/hr (with most Phoenix and Scottsdale shops quoting upfront flat-rate pricing: $150–$350 for drain clearing, $1,500–$2,600 for standard 50-gallon tank installs).",
    permitSpecificQ: "Do Phoenix and Tucson require permits for water heater swaps and slab leak reroutes?",
    permitSpecificA:
      "Yes. Most Arizona cities require plumbing permits for tank and tankless water heater replacements, overhead PEX slab-leak reroutes, main sewer replacements, and gas-line extensions — verifying proper pan drainage, T&P termination, and expansion tanks.",
  },
  AR: {
    codeStandard: "Arkansas State Plumbing Code (IPC-based), overseen by the Arkansas Department of Health",
    licensingNuance:
      "Arkansas licenses plumbers statewide through the Arkansas Department of Health (ADH) Plumbing & Natural Gas Section. Confirm your contractor holds a current Master Plumber license (and Gas Fitter endorsement for gas lines) before approving major work.",
    localHazardQ: "Why do Arkansas homes suffer sudden pipe bursts during winter ice storms?",
    localHazardA:
      "Many Arkansas homes built on vented crawlspaces or pier-and-beam foundations have uninsulated copper or CPVC supply lines and non-frost-proof hose bibs exposed beneath the floor. Sharp Ozark and Delta Arctic cold snaps quickly freeze these crawlspace lines unless pipes are sleeved and foundation vents are closed.",
    costDetail:
      "Arkansas plumbing rates are among the most affordable in the US at $75–$130/hr on average, with Northwest Arkansas (Bentonville/Fayetteville) and Little Rock trending slightly higher than rural counties.",
    permitSpecificQ: "Who inspects residential plumbing permits in Arkansas?",
    permitSpecificA:
      "In incorporated cities like Little Rock, Fort Smith, and Fayetteville, municipal building inspectors handle plumbing permits; in smaller towns and unincorporated areas, the Arkansas Department of Health inspects new installations, water heater swaps, and natural gas piping.",
  },
  CA: {
    codeStandard: "California Plumbing Code (CPC — Title 24, Part 5, based on the UPC with strict seismic and water-conservation rules)",
    licensingNuance:
      "California enforces one of the strictest licensing thresholds in the country: any plumbing repair, installation, or drain job exceeding $500 in combined labor and materials legally requires a CSLB Class C-36 Plumbing Contractor license, active workers' compensation (if employees exist), and a $25,000 contractor bond.",
    localHazardQ: "What California-specific rules apply when replacing a water heater or older sewer line?",
    localHazardA:
      "California Title 24 code mandates dual heavy-gauge earthquake seismic strapping (upper and lower third) on every storage water heater, ultra-low-NOx gas burners (or electric heat-pump water heaters in strict air-quality districts like the Bay Area and South Coast), and low-flow WaterSense fixtures. Many coastal cities also require a sewer lateral compliance inspection at point of sale.",
    costDetail:
      "California plumbers average $110–$195/hr due to licensing overhead, insurance, and fuel/labor costs, with San Francisco, Silicon Valley, coastal Los Angeles, and San Diego running highest and Central Valley metros slightly lower.",
    permitSpecificQ: "Can a California plumber install a water heater or copper repipe without pulling a city permit?",
    permitSpecificA:
      "No — California cities strictly require permits for water heater replacements, whole-house repipes, trenchless sewer lining, and gas repairs. Unpermitted water heaters lacking seismic straps or expansion tanks routinely hold up escrow during California home sales.",
  },
  CO: {
    codeStandard: "Colorado Plumbing Code (IPC with Colorado State Plumbing Board amendments)",
    licensingNuance:
      "Colorado requires both an individual Master/Journeyman Plumber license AND a separate Plumbing Contractor registration through the Colorado Department of Regulatory Agencies (DORA). Every residential job must be overseen by a registered Plumbing Contractor with a Master Plumber of record.",
    localHazardQ: "Why do Colorado Front Range homes experience both burst winter pipes and shifting sewer lines?",
    localHazardA:
      "Rapid 50-degree Chinook temperature plunges burst poorly insulated garage, crawlspace, and exterior-wall pipes every winter, while expansive bentonite clay soils along the Denver–Colorado Springs–Fort Collins corridor heave foundations and bend buried sewer laterals into chronic 'bellies.'",
    costDetail:
      "Colorado plumbing companies typically bill $95–$165/hr along the Front Range and slightly higher in mountain resort counties (Summit, Eagle, Pitkin) due to travel distance and winter access.",
    permitSpecificQ: "Does Colorado require state or local permits for water heaters and gas lines?",
    permitSpecificA:
      "Home-rule cities (Denver, Aurora, Boulder, Colorado Springs) issue and inspect their own plumbing permits; in unincorporated counties without local inspection offices, the Colorado State Plumbing Board issues and inspects the permits directly.",
  },
  CT: {
    codeStandard: "Connecticut State Building Code (IPC-based)",
    licensingNuance:
      "Connecticut issues strict statewide occupational licenses through the Department of Consumer Protection (DCP): a P-1 Unlimited Plumbing Contractor license is required to contract directly with homeowners and pull permits, while P-2 Journeypersons must work under a P-1 contractor.",
    localHazardQ: "What plumbing issues are most common in Connecticut's older New England housing stock?",
    localHazardA:
      "Many pre-1960 Connecticut colonials and multi-family homes still contain corroded galvanized steel branches, vintage cast-iron sewer stacks, steam/hydronic radiators, and private-well iron/manganese mineral staining that clogs shower cartridges and water heaters.",
    costDetail:
      "Licensed Connecticut plumbers typically charge $100–$175/hr, with Fairfield County and Gold Coast suburbs closer to the upper end and Hartford/New Haven counties near the middle.",
    permitSpecificQ: "Do Connecticut towns require plumbing permits for replacing water heaters and gas lines?",
    permitSpecificA:
      "Yes — nearly every Connecticut town building department requires a plumbing permit (signed by a P-1 license holder) for water heater replacements, oil-to-gas conversions, boiler swaps, and drain relocations.",
  },
  DE: {
    codeStandard: "International Plumbing Code (IPC) adopted statewide across New Castle, Kent, and Sussex counties",
    licensingNuance:
      "Delaware requires a statewide Master Plumber license issued by the Delaware Board of Plumbing, Heating, Ventilation, Air Conditioning and Refrigeration Examiners (DELPROS) to pull plumbing permits and operate a plumbing business.",
    localHazardQ: "How do coastal salt air and high water tables affect Delaware plumbing systems?",
    localHazardA:
      "In Sussex County beach communities (Lewes, Rehoboth, Bethany) and low-lying coastal bays, salt-laden air corrodes exterior hose bibs, outdoor shower valves, and tankless vent terminations fast, while acidic well groundwater causes copper pinhole leaks unless paired with an acid neutralizer.",
    costDetail:
      "Delaware plumbing companies average $85–$150/hr, with New Castle County (Wilmington/Newark) and coastal vacation towns seeing peak seasonal demand in spring and summer.",
    permitSpecificQ: "Are county plumbing permits required for sewer repairs and repiping in Delaware?",
    permitSpecificA:
      "Yes — New Castle, Kent, and Sussex counties (plus incorporated cities like Wilmington and Dover) require licensed Master Plumbers to permit water heater swaps, underground sewer/water main replacements, and fixture rough-ins.",
  },
  DC: {
    codeStandard: "District of Columbia Plumbing Code (IPC with DC Construction Codes Supplement)",
    licensingNuance:
      "Washington, DC requires a District Master Plumber / Gasfitter license issued by the DC Department of Licensing and Consumer Protection (DLCP). Maryland or Virginia licenses alone do NOT legally authorize plumbing work inside DC limits.",
    localHazardQ: "What makes plumbing repairs in historic DC row houses uniquely challenging?",
    localHazardA:
      "Century-old brick row houses across Capitol Hill, Dupont, Columbia Heights, and Georgetown often have shared party-wall stacks, buried cast-iron under-basement drains, tight cellar access, and legacy lead water service lines (which DC Water actively helps homeowners replace through its Lead Free DC program).",
    costDetail:
      "Because of urban parking logistics, historic building complexity, and District licensing overhead, DC plumbers typically range from $105–$185/hr, with flat-rate diagnostic fees common before work starts.",
    permitSpecificQ: "When does DC Department of Buildings (DOB) require a plumbing permit?",
    permitSpecificA:
      "DOB requires a trade permit (postcard or full permit) for water heater installations, gas line repairs/pressure tests, backwater valves, sewer lateral work, and fixture replacements that alter supply or drain piping.",
  },
  FL: {
    codeStandard: "Florida Building Code — Plumbing (IPC-based with hurricane, high-water-table, and backflow provisions)",
    licensingNuance:
      "Florida issues two legal licensing paths through DBPR: a State Certified Plumbing Contractor (prefix 'CFC') valid anywhere in Florida, or a locally Registered Plumbing Contractor (prefix 'RF') valid only inside the specific county/city where registered. Always check DBPR status before signing.",
    localHazardQ: "Why are cast-iron sewer failures and slab leaks so widespread across Florida homes?",
    localHazardA:
      "Hundreds of thousands of Florida homes built between 1950 and 1975 sit on concrete slabs over high water tables and sandy soil with buried cast-iron drain pipes that have now passed their 50-year lifespan — rusting out along the bottom ('channeling'). Meanwhile, hard limestone groundwater corrodes under-slab copper water lines, making overhead attic PEX repipes one of Florida's most common upgrades.",
    costDetail:
      "Florida plumbers typically charge $85–$155/hr statewide, with Miami–Fort Lauderdale, Palm Beach, Naples, and Tampa Bay near the upper band and interior/Panhandle cities closer to $85–$125/hr.",
    permitSpecificQ: "Do Florida cities require permits for water heaters, repipes, and cast-iron sewer replacements?",
    permitSpecificA:
      "Yes — Florida municipalities strictly enforce Notice of Commencement and plumbing permits on whole-house repipes, water heater replacements, cast-iron sewer tunneling/lining, and backflow preventers. Open or missing permits are a major deal-breaker for Florida homeowners insurance renewals.",
  },
  GA: {
    codeStandard: "Georgia State Minimum Standard Plumbing Code (IPC with Georgia amendments)",
    licensingNuance:
      "Georgia licenses plumbers statewide through the State Construction Industry Licensing Board — Division of Master and Journeyman Plumbers. Class I (restricted to residential/light commercial) or Class II (unrestricted) Master Plumber licensure is required to pull permits and run a plumbing business.",
    localHazardQ: "Why do Georgia homes built in the 1980s and 1990s face sudden pipe failures?",
    localHazardA:
      "Metro Atlanta and suburban Georgia experienced a massive housing boom during the 1978–1995 era when gray polybutylene (PB) supply piping was widely installed. Over decades, municipal chlorine oxidizes PB pipes from the inside out, causing sudden bursts — alongside Georgia red-clay sewer shifts and root-invaded yards.",
    costDetail:
      "Georgia plumbers generally run $80–$145/hr, with Atlanta metro suburbs (Alpharetta, Marietta, Sandy Springs) near the top and Savannah, Augusta, and Macon slightly lower.",
    permitSpecificQ: "Are permits required for replacing a water heater or main water line in Georgia?",
    permitSpecificA:
      "Most Georgia counties and cities require plumbing permits for water heater replacements, gas-line pressure tests, whole-house polybutylene repipes, and main sewer replacements — ensuring thermal expansion tanks and proper flue venting are inspected.",
  },
  HI: {
    codeStandard: "Uniform Plumbing Code (UPC) with Hawaii county amendments and mandatory solar water heating rules",
    licensingNuance:
      "Hawaii strictly regulates both the business and the field worker through DCCA: the company must hold a C-37 Plumbing Contractor license AND technicians performing the work must hold an active Hawaii Journey Worker or Master Plumber license.",
    localHazardQ: "How do salt air, volcanic minerals, and solar water heaters affect plumbing in Hawaii?",
    localHazardA:
      "Trade-wind salt spray rapidly corrodes exterior copper lines, hose bibs, galvanized hangers, and tankless cabinets on Oahu, Maui, Kauai, and the Big Island. In addition, Hawaii's mandatory solar thermal water heating systems on newer homes require specialized plumbers familiar with rooftop collector loops, mixing valves, and circulation pumps.",
    costDetail:
      "High island material shipping costs and strict licensing put Hawaii plumbing rates at $105–$180/hr across Honolulu and neighbor islands.",
    permitSpecificQ: "Do Hawaii counties require permits for solar/tankless water heaters and plumbing remodels?",
    permitSpecificA:
      "Yes — county building departments (such as Honolulu DPP) require plumbing permits for solar water heater installs, gas/tankless conversions, fixture relocations, and sewer connections.",
  },
  ID: {
    codeStandard: "Idaho State Plumbing Code (UPC with Idaho Division of Occupational & Professional Licenses amendments)",
    licensingNuance:
      "Idaho licenses Plumbing Contractors, Journeymen, and Apprentices statewide through the Division of Occupational & Professional Licenses (DOPL). Contractors must maintain both an Idaho Plumbing Contractor license and Idaho Contractor Registration.",
    localHazardQ: "What plumbing challenges are most common in Boise and mountain Idaho communities?",
    localHazardA:
      "Cold high-desert and mountain winters expose crawlspace pipes and exterior spigots to repeated freeze-thaw bursts, while mineral-rich Treasure Valley and Snake River Plain groundwater builds heavy lime scale inside water heaters, shower valves, and irrigation backflow assemblies.",
    costDetail:
      "Idaho plumbing rates generally run $85–$150/hr across Boise, Meridian, Nampa, Coeur d'Alene, and Idaho Falls.",
    permitSpecificQ: "Who inspects residential plumbing work in Idaho?",
    permitSpecificA:
      "Larger municipalities (like Boise and Meridian) run their own city plumbing inspection departments, while smaller towns and rural counties are inspected directly by Idaho DOPL state plumbing inspectors.",
  },
  IL: {
    codeStandard: "Illinois State Plumbing Code (77 Ill. Adm. Code 890) — plus the City of Chicago's own strict municipal plumbing code",
    licensingNuance:
      "Illinois enforces one of the strictest plumbing licensing systems in America through IDPH: plumbing companies must register as Illinois Plumbing Contractors employing Illinois Licensed Plumbers, and work inside Chicago city limits additionally requires a City of Chicago Plumbing Contractor license.",
    localHazardQ: "Why are cast iron, copper, and overhead sewer conversions so emphasized in Illinois homes?",
    localHazardA:
      "Unlike most states, the Illinois Plumbing Code (and especially Chicago) limits plastic piping in certain commercial/multi-unit or Chicago residential applications and emphasizes durable copper and cast iron. Meanwhile, sub-zero Lake Michigan cold snaps and heavy spring storms make overhead sewer conversions and battery-backup sump/ejector pumps essential for Chicago-area basements.",
    costDetail:
      "Illinois plumbing companies average $95–$170/hr, with Chicago and collar counties (DuPage, Lake, Cook) at the upper end and downstate markets (Peoria, Champaign, Springfield) closer to $90–$130/hr.",
    permitSpecificQ: "Does Illinois have special rules for lead water service lines and basement flood control?",
    permitSpecificA:
      "Yes — under the Illinois Lead Service Line Replacement and Notification Act, Illinois municipalities are actively inventorying and replacing lead service lines, and any partial disturbance triggers strict replacement rules. Permits are also required for overhead sewers, flood-control check valves, and water heaters.",
  },
  IN: {
    codeStandard: "Indiana Plumbing Code (675 IAC 16 — IPC with Indiana Fire Prevention & Building Safety Commission amendments)",
    licensingNuance:
      "Indiana issues statewide Plumbing Contractor and Journeyman Plumber licenses through the Indiana Plumbing Commission (PLA). Verify an active PC (Plumbing Contractor) license before hiring for installations or repairs.",
    localHazardQ: "How does Indiana's hard limestone groundwater impact household plumbing?",
    localHazardA:
      "Much of central and northern Indiana sits over limestone aquifers producing 12–20+ gpg hard water. Without a functioning water softener, Indiana homes see fast water-heater sediment knocking, seized shutoff valves, and scaled-up tankless exchangers — alongside basement sump strain during heavy Midwest spring rains.",
    costDetail:
      "Indiana plumbing rates typically range from $80–$140/hr across Indianapolis, Fort Wayne, Evansville, and South Bend, with Lake County/Northwest Indiana trending closer to Chicagoland rates.",
    permitSpecificQ: "Which plumbing projects need a local permit in Indiana?",
    permitSpecificA:
      "Local city and county building departments (such as Indianapolis BNS) generally require plumbing permits for sewer lateral replacements, water heater upgrades involving venting/gas changes, whole-house repipes, and basement bathroom rough-ins.",
  },
  IA: {
    codeStandard: "Iowa State Plumbing Code (UPC-based under Iowa Plumbing & Mechanical Systems Board)",
    licensingNuance:
      "Iowa requires statewide Contractor, Master, and Journeyman plumbing licenses through the Iowa Department of Inspections, Appeals, and Licensing (DIAL) Plumbing & Mechanical Systems Board.",
    localHazardQ: "What winter and spring plumbing risks affect Iowa homeowners most?",
    localHazardA:
      "Sub-zero Arctic blasts across Iowa frequently freeze exterior sillcocks, garage-adjacent supply lines, and unheated basement rim joists. When winter snowpack melts rapidly in March and April, basement sump pumps and sanitary sewer check valves face peak load — making battery backup sump systems vital.",
    costDetail:
      "Iowa plumbing companies generally charge $80–$140/hr across Des Moines, Cedar Rapids, Davenport, and Iowa City.",
    permitSpecificQ: "Do Iowa cities require permits for water heaters and residential sewer repairs?",
    permitSpecificA:
      "Yes — municipalities like Des Moines, Ames, and Cedar Rapids require licensed plumbing contractors to pull permits for water heater swaps, underground sewer/water main repairs, gas piping, and fixture additions.",
  },
  KS: {
    codeStandard: "IPC or UPC adopted locally at the city or county level (no single statewide uniform residential licensing board)",
    licensingNuance:
      "Kansas does NOT issue a single statewide plumbing license — instead, Master and Journeyman plumbers are tested and licensed locally by cities and counties (such as Wichita/Sedgwick County, Johnson County Contractor Licensing, Topeka, and Lawrence). Always ask for your plumber's active municipal/county Master license.",
    localHazardQ: "Why do clay soils and hard water cause recurring plumbing repairs in Kansas?",
    localHazardA:
      "Expansive Plains clay soils shrink during dry Kansas summers and swell after thunderstorms, shearing vintage clay sewer laterals in older Wichita, Topeka, and Kansas City neighborhoods. Hard mineral groundwater also shortens water heater element and anode lifespan unless flushed annually.",
    costDetail:
      "Kansas plumbers typically charge $80–$140/hr, with Johnson County (Overland Park/Olathe) near the top and Wichita/central Kansas closer to $80–$120/hr.",
    permitSpecificQ: "How should Kansas homeowners check permit requirements without a state licensing board?",
    permitSpecificA:
      "Contact your city building inspection office (or county planning office in Johnson/Sedgwick counties). Permits are routinely required for water heaters, gas line pressure tests, sewer lateral replacements, and backflow preventer testing.",
  },
  KY: {
    codeStandard: "Kentucky State Plumbing Code (815 KAR Chapter 20 — one of the nation's thorough state-inspected plumbing codes)",
    licensingNuance:
      "Kentucky requires statewide Master and Journeyman Plumber licenses issued by the Kentucky Department of Housing, Buildings and Construction (DHBC). Only a Kentucky Master Plumber can contract plumbing installations and pull state plumbing permits.",
    localHazardQ: "How does Kentucky's karst limestone geology affect household water and drains?",
    localHazardA:
      "Bluegrass and central Kentucky limestone aquifers deliver noticeably hard water that leaves chalky scale on fixtures and inside water heaters, while humid crawlspaces, aging clay sewers in historic Louisville/Lexington neighborhoods, and winter freeze-thaw cycles drive high demand for repiping and sewer camera work.",
    costDetail:
      "Kentucky plumbing companies generally bill $80–$140/hr across Louisville, Lexington, Northern Kentucky (Covington/Florence), and Bowling Green.",
    permitSpecificQ: "Who inspects residential plumbing permits in Kentucky?",
    permitSpecificA:
      "Unlike most states where only cities inspect, the Kentucky DHBC Division of Plumbing conducts statewide state-level plumbing permitting and inspections across virtually all 120 counties for new rough-ins, water heaters, and sewer connections.",
  },
  LA: {
    codeStandard: "Louisiana State Uniform Construction Code (IPC-based)",
    licensingNuance:
      "Louisiana requires a statewide Master Plumber license (and Master Natural Gas Fitter endorsement for gas lines) issued by the State Plumbing Board of Louisiana (SPBLA), plus active liability insurance registered with the board.",
    localHazardQ: "Why are sewer bellies and sunken under-slab drains so common in Louisiana?",
    localHazardA:
      "Soft alluvial delta soils and subsidence across New Orleans, Baton Rouge, Metairie, and Lafayette cause ground movement beneath raised pier-and-beam and slab homes — creating low sags ('bellies') and separated joints in buried sewer lines. Uninsulated raised crawlspace piping also bursts easily during rare southern freezes.",
    costDetail:
      "Louisiana plumbing companies typically charge $80–$145/hr, with emergency hurricane-recovery and freeze-event periods spiking demand significantly.",
    permitSpecificQ: "Do Louisiana parishes require permits for under-slab sewer repairs and gas lines?",
    permitSpecificA:
      "Yes — parish and city permit offices (such as Orleans Parish Safety & Permits and East Baton Rouge) require SPBLA-licensed Master Plumbers to pull permits and pass pressure/hydrostatic tests on sewer replacements, gas lines, and water heaters.",
  },
  ME: {
    codeStandard: "Maine Uniform Plumbing Code (UPC with Maine state amendments)",
    licensingNuance:
      "Maine licenses Master and Journeyman Plumbers statewide through the Maine Plumbers' Examining Board (Office of Professional and Occupational Regulation). Only a licensed Master Plumber may contract residential work independently.",
    localHazardQ: "What plumbing hazards do Maine's harsh winters and rural private wells create?",
    localHazardA:
      "Long sub-zero Maine winters make frost-free sillcocks, conditioned utility rooms, freeze alarms, and boiler/hydronic maintenance essential. In addition, roughly half of Maine households rely on private drilled wells, where acidic pH, iron, radon, and arsenic require water-treatment filtration to stop copper pipe corrosion.",
    costDetail:
      "Maine plumbers typically charge $90–$155/hr across Portland, Bangor, Lewiston, and coastal Midcoast communities.",
    permitSpecificQ: "Who issues plumbing permits in Maine towns?",
    permitSpecificA:
      "Each Maine municipality appoints a Local Plumbing Inspector (LPI) who issues both internal plumbing permits (fixture changes, water heaters, remodels) and subsurface wastewater disposal (septic) permits.",
  },
  MD: {
    codeStandard: "Maryland State Plumbing Code (National Standard Plumbing Code — NSPC) plus separate WSSC Plumbing Code in Montgomery & Prince George's counties",
    licensingNuance:
      "Maryland has a critical regional twist: most of the state requires a Maryland State Board of Plumbing Master Plumber/Gas Fitter license, EXCEPT Montgomery and Prince George's counties (which require a separate WSSC Water Master Plumber license) and Baltimore County (which has local board registration).",
    localHazardQ: "What plumbing problems are most prevalent in Maryland homes?",
    localHazardA:
      "Older Baltimore row homes and inner-ring DC suburbs frequently deal with aging cast-iron stacks, terracotta sewer laterals choked by mature oak/maple roots, polybutylene supply lines in 1980s–90s townhomes, and basement sump/backup failures during Chesapeake coastal storms.",
    costDetail:
      "Maryland plumbing companies average $95–$165/hr, with Montgomery County, Howard County, and Annapolis at the upper end and Baltimore/western Maryland slightly lower.",
    permitSpecificQ: "Where do homeowners check permits in Montgomery & Prince George's counties vs. the rest of Maryland?",
    permitSpecificA:
      "In Montgomery and Prince George's counties, WSSC Water issues and inspects plumbing permits directly; across Baltimore, Anne Arundel, Howard, and other Maryland counties, the local county permits department handles water heater, gas, and sewer permits.",
  },
  MA: {
    codeStandard: "Massachusetts Fuel Gas and Plumbing Code (248 CMR) — a unique, strictly enforced state code",
    licensingNuance:
      "Massachusetts maintains one of the strictest licensing laws in the US through the Board of State Examiners of Plumbers and Gas Fitters: every plumber on site must hold an active Massachusetts Master or Journeyman license (no unlicensed handymen), and even fixtures/valves must appear on the state's Board-Approved Product list.",
    localHazardQ: "Why do Massachusetts homes frequently deal with frozen pipes, steam/hydronic boilers, and cast-iron drains?",
    localHazardA:
      "Greater Boston and New England have some of the oldest housing stock in America — filled with century-old cast-iron waste stacks, lead or brass water branches, steam/hot-water heating boilers, and uninsulated exterior-wall plumbing susceptible to January nor'easter freeze bursts.",
    costDetail:
      "Because of strict 248 CMR licensing, insurance, and Northeast operating costs, Massachusetts plumbers average $105–$185/hr, with Metro Boston, Cambridge, and Cape Cod at the upper tier.",
    permitSpecificQ: "Do Massachusetts towns really require a plumbing permit even to swap a water heater or toilet?",
    permitSpecificA:
      "Yes — under 248 CMR, virtually all plumbing replacements (water heaters, gas appliances, fixture swaps beyond minor washer/cartridge repair) legally require a Massachusetts Master Plumber to pull a local town plumbing permit and schedule an inspection.",
  },
  MI: {
    codeStandard: "Michigan Plumbing Code (IPC with Michigan Bureau of Construction Codes amendments)",
    licensingNuance:
      "Michigan requires BOTH a Plumbing Contractor license AND a Master Plumber license (plus licensed Journeymen on job sites) regulated statewide by Michigan LARA (Bureau of Construction Codes).",
    localHazardQ: "What basement and winter plumbing issues hit Michigan homeowners hardest?",
    localHazardA:
      "Deep Great Lakes freezes split exterior hose bibs and uninsulated crawlspace pipes, while heavy spring thaw and summer cloudbursts across Metro Detroit, Grand Rapids, and Ann Arbor overload municipal combined sewers — making backwater check valves and battery-backed sump pumps critical for finished basements.",
    costDetail:
      "Michigan plumbing companies typically run $85–$150/hr across Detroit suburbs, Grand Rapids, Ann Arbor, and Lansing.",
    permitSpecificQ: "Are city permits required for water heater swaps and lead service line work in Michigan?",
    permitSpecificA:
      "Yes — local building departments (or LARA in municipalities without local enforcement) require plumbing permits for water heaters, sewer/water service replacements, and backwater valves. Michigan also enforces an aggressive statewide Lead and Copper Rule replacing lead service lines.",
  },
  MN: {
    codeStandard: "Minnesota Plumbing Code (Chapter 4714 — based on the UPC with strict cold-climate and backflow rules)",
    licensingNuance:
      "Minnesota requires statewide Plumbing Contractor registration with a $25,000 surety bond and liability insurance, plus licensed Master and Journeyman plumbers overseen by the Minnesota Department of Labor and Industry (DLI).",
    localHazardQ: "How do Minnesota's extreme winter freeze depths and hard water affect residential plumbing?",
    localHazardA:
      "Frost penetrates 5 to 6+ feet deep in Minnesota, requiring deep buried water mains, properly sloped 10- to 12-inch frost-free hose bibs, and vigilant crawlspace heat. Hard glacial groundwater also demands reliable water softeners and annual water heater flushing, while spring snowmelt heavily taxes basement sump pumps.",
    costDetail:
      "Minnesota plumbers average $95–$165/hr across Minneapolis–St. Paul, Rochester, and Duluth.",
    permitSpecificQ: "Do Minnesota cities require permits for water softeners and water heaters?",
    permitSpecificA:
      "Yes — many Twin Cities suburbs and Minnesota municipalities require plumbing permits for water heater replacements, water softener installations (checking air-gap drain code), sewer lining, and basement bathroom rough-ins.",
  },
  MS: {
    codeStandard: "International Plumbing Code (IPC) adopted at the county and municipal level",
    licensingNuance:
      "Mississippi requires a Mississippi State Board of Contractors (MSBOC) license for residential construction/remodeling over $50,000 (or commercial over $50,000), while day-to-day residential service plumbers are licensed and bonded at the municipal or county level (such as Jackson, Gulfport, and DeSoto County).",
    localHazardQ: "What soil and climate conditions cause plumbing trouble in Mississippi?",
    localHazardA:
      "Highly expansive Yazoo clay around Jackson and central Mississippi shifts foundations dramatically, snapping cast-iron and PVC sewer laterals beneath homes. Along the Gulf Coast, high groundwater and salt humidity corrode exterior fixtures, while rare hard freezes burst exposed pier-and-beam crawlspace pipes.",
    costDetail:
      "Mississippi plumbing rates average $75–$130/hr, with DeSoto County (Memphis metro), Madison/Rankin counties, and Gulf Coast cities toward the upper half.",
    permitSpecificQ: "How do Mississippi homeowners verify credentials before hiring a local plumber?",
    permitSpecificA:
      "Ask for the contractor's city or county Master Plumber license card, confirm general liability insurance, and verify that they pull municipal permits for water heaters, gas lines, and sewer repairs.",
  },
  MO: {
    codeStandard: "IPC or UPC adopted locally by Missouri counties and municipalities",
    licensingNuance:
      "Missouri does NOT issue a statewide plumbing license — instead, major metros enforce strict local Master and Journeyman plumbing boards (such as St. Louis County, City of St. Louis, Kansas City, and Springfield). Always confirm active county or city licensing before hiring.",
    localHazardQ: "Why are clay sewer backups and winter freeze bursts common in Missouri?",
    localHazardA:
      "Historic brick neighborhoods across St. Louis and Kansas City still run original vitrified clay sewer laterals heavily targeted by tree roots (St. Louis County even maintains a popular Sewer Lateral Repair Program funded via property taxes). Sharp Midwest Arctic blasts also catch uninsulated crawlspaces and exterior spigots off guard.",
    costDetail:
      "Missouri plumbing companies typically charge $80–$145/hr across St. Louis, Kansas City, Springfield, and Columbia.",
    permitSpecificQ: "Does St. Louis County or Kansas City help pay for broken residential sewer laterals?",
    permitSpecificA:
      "St. Louis County and many St. Louis municipalities operate resident-funded Sewer Lateral Repair Programs that cover a major portion of eligible main-line repairs once verified by a licensed plumber's camera inspection — always check your municipal eligibility before paying privately.",
  },
  MT: {
    codeStandard: "Uniform Plumbing Code (UPC) adopted statewide by the Montana Department of Labor & Industry",
    licensingNuance:
      "Montana requires statewide Master and Journeyman Plumber licenses issued by the Montana Board of Plumbers (DLI), plus Montana Construction Contractor Registration for businesses.",
    localHazardQ: "What plumbing failures happen most often during Montana winters?",
    localHazardA:
      "Sustained sub-zero temperatures (-20°F to -40°F) split poorly pitched outdoor spigots, freeze unheated crawlspace manifolds, and strain rural well pressure tanks and hydronic radiant-floor boilers. Hard mountain mineral water also clogs tankless heaters quickly without scale filtration.",
    costDetail:
      "Montana plumbers typically range from $85–$150/hr across Billings, Missoula, Bozeman, and Kalispell, with high-growth resort valleys (Gallatin/Flathead) running toward the top.",
    permitSpecificQ: "Do Montana homeowners need state or city permits for water heaters and repipes?",
    permitSpecificA:
      "Certified cities (Billings, Missoula, Bozeman, Great Falls, Helena) issue local plumbing permits; outside city limits, the Montana Building Codes Program handles state plumbing permits and inspections.",
  },
  NE: {
    codeStandard: "UPC or IPC adopted at the municipal level (e.g., Omaha and Lincoln enforce local plumbing codes)",
    licensingNuance:
      "Nebraska licenses plumbers locally through municipal plumbing boards rather than a single state board — cities such as Omaha, Lincoln, and Grand Island require city-tested Master Plumber licenses and bonds to pull permits and perform residential work.",
    localHazardQ: "What seasonal plumbing issues should Nebraska homeowners prepare for?",
    localHazardA:
      "Bitter Great Plains wind chills freeze exterior-wall kitchen pipes and hose bibs every winter, while hard Missouri/Platte River mineral water accelerates sediment accumulation in storage water heaters and heavy spring storms test basement sump and ejector pumps.",
    costDetail:
      "Nebraska plumbing rates generally run $80–$140/hr in Omaha, Lincoln, Bellevue, and Kearney.",
    permitSpecificQ: "When are municipal permits required in Omaha and Lincoln?",
    permitSpecificA:
      "Both Omaha and Lincoln require city-licensed Master Plumbers to pull permits for water heater replacements, gas piping, main sewer repairs, backflow preventers, and fixture rough-ins.",
  },
  NV: {
    codeStandard: "Uniform Plumbing Code (UPC) with Southern Nevada / Northern Nevada local amendments",
    licensingNuance:
      "Nevada strictly enforces contractor licensing through the Nevada State Contractors Board (NSCB): a Class C-1 Plumbing & Heating license is legally required for any job totaling $1,000 or more (or any work requiring a building permit).",
    localHazardQ: "Why do Las Vegas and Reno homes experience rapid water heater failure and pinhole leaks?",
    localHazardA:
      "Colorado River water serving Las Vegas and Henderson averages 15–17+ gpg of extreme calcium hardness — calcifying water heaters, angle stops, and tankless coils rapidly unless softened. High municipal supply pressures in hillside neighborhoods also blow out failed pressure-reducing valves (PRVs) and trigger copper slab leaks.",
    costDetail:
      "Nevada plumbing companies typically charge $90–$160/hr across Las Vegas, Henderson, Reno, and Sparks, with upfront flat-rate pricing standard on residential calls.",
    permitSpecificQ: "Do Clark County and Washoe County require permits for water heater replacements?",
    permitSpecificA:
      "Yes — Las Vegas, Henderson, Clark County, and Reno/Washoe County require permits for tank and tankless water heater installs (including seismic strapping and expansion tanks), gas lines, and whole-house PEX repipes.",
  },
  NH: {
    codeStandard: "International Plumbing Code (IPC) with New Hampshire State Building Code amendments",
    licensingNuance:
      "New Hampshire licenses Master and Journeyman Plumbers statewide through the Office of Professional Licensure and Certification (OPLC) Mechanical Licensing Board, with separate Fuel Gas Fitter certification required for propane and natural gas piping.",
    localHazardQ: "How do New Hampshire winters and private granite bedrock wells impact home plumbing?",
    localHazardA:
      "Deep New England freezes put vacant vacation homes, uninsulated basements, and exterior spigots at constant burst risk. Meanwhile, rural New Hampshire bedrock wells frequently contain hard minerals, iron, acidic pH, or radon — corroding copper piping unless properly treated.",
    costDetail:
      "New Hampshire plumbers generally bill $90–$160/hr across Manchester, Nashua, Concord, and the Seacoast/Lakes Region.",
    permitSpecificQ: "Do New Hampshire towns require separate licensing for gas water heaters or propane lines?",
    permitSpecificA:
      "Yes — in New Hampshire, anyone working on propane or natural gas piping or appliances must hold an active NH Fuel Gas Fitter license in addition to plumbing licensure, and town building departments inspect installations.",
  },
  NJ: {
    codeStandard: "National Standard Plumbing Code (NSPC) adopted statewide under the New Jersey Uniform Construction Code (UCC)",
    licensingNuance:
      "New Jersey strictly requires a Licensed Master Plumber (LMP) certified by the NJ State Board of Examiners of Master Plumbers (with a visible 36BI license number and pressure seal) to contract plumbing work and pull municipal UCC permits.",
    localHazardQ: "What plumbing problems are most common in New Jersey's dense older suburbs and shore towns?",
    localHazardA:
      "Aging pre-1960 colonials and capes across North and Central Jersey commonly suffer rusted cast-iron basement drains, clay street sewers choked by shade trees, and basement flooding during nor'easters, while Jersey Shore homes deal with salt corrosion and winterization freeze bursts.",
    costDetail:
      "New Jersey plumbing companies typically charge $100–$175/hr, with Bergen, Essex, Morris, and Monmouth counties at the upper end.",
    permitSpecificQ: "Do New Jersey municipalities require a UCC plumbing permit for a basic water heater replacement?",
    permitSpecificA:
      "Yes — under New Jersey UCC rules, replacing a residential water heater, sewer lateral, boiler, or gas line requires a Licensed Master Plumber to submit a sealed Plumbing Subcode Technical Section and pass local municipal inspection.",
  },
  NM: {
    codeStandard: "New Mexico Plumbing Code (UPC-based under the Construction Industries Division — CID)",
    licensingNuance:
      "New Mexico licenses both companies and individual tradespeople statewide through CID: a business needs an MM-1 Plumbing (or MM-98 Mechanical) Contractor license, and field technicians need an active New Mexico Journeyman Plumber (JP) or Gas (JG) certificate.",
    localHazardQ: "Why do Albuquerque and Santa Fe homes face both hard-water scale and night-freeze bursts?",
    localHazardA:
      "High-desert altitude produces huge 35°F–45°F day-to-night temperature swings that burst unprotected evaporative-cooler (swamp cooler) lines and exterior spigots every fall and winter. Alkaline hard water and aging galvanized steel or polybutylene supply lines in mid-century homes also drive high repiping demand.",
    costDetail:
      "New Mexico plumbers average $80–$145/hr across Albuquerque, Rio Rancho, Las Cruces, and Santa Fe (with Santa Fe running toward the upper band).",
    permitSpecificQ: "Who inspects residential plumbing permits in New Mexico?",
    permitSpecificA:
      "Larger cities such as Albuquerque, Santa Fe, and Las Cruces inspect permits locally; in smaller towns and rural counties, New Mexico CID state inspectors handle plumbing and gas pressure-test inspections.",
  },
  NY: {
    codeStandard: "Plumbing Code of New York State (IPC-based) statewide — plus the separate NYC Plumbing Code inside the five boroughs",
    licensingNuance:
      "New York does NOT issue a single statewide plumbing license: Master Plumbers are examined and licensed at the city, town, or county level (for example, NYC DOB Licensed Master Plumber in the five boroughs, Westchester/Nassau/Suffolk county boards, Buffalo, Rochester, and Syracuse). Always verify local municipal licensing.",
    localHazardQ: "What plumbing challenges define New York homes from NYC brownstones to Upstate winters?",
    localHazardA:
      "In NYC brownstones and co-ops, plumbers navigate tight vertical chases, vintage brass/galvanized risers, steam heating systems, and strict DOB Local Law 152 gas inspections. Across Long Island, Hudson Valley, and Upstate NY (Buffalo, Rochester, Syracuse), deep freezes, century-old clay sewers, and basement sump demands dominate.",
    costDetail:
      "New York plumbing rates span a wide band: $125–$215/hr across NYC, Long Island, and Westchester, compared with $95–$150/hr in Buffalo, Rochester, Syracuse, and Albany.",
    permitSpecificQ: "Why are NYC gas-line shutdowns and restorations so strict compared to other cities?",
    permitSpecificA:
      "In New York City, if Con Edison or National Grid locks a gas meter for a leak, only a NYC DOB Licensed Master Plumber can file an LAA permit, perform a witnessed pressure test, and obtain DOB authorization for the utility to restore gas service.",
  },
  NC: {
    codeStandard: "North Carolina State Building Code — Plumbing Code (IPC with NC amendments)",
    licensingNuance:
      "North Carolina strictly requires a statewide Plumbing Contractor license (Class I or Class II) issued by the NC State Board of Examiners of Plumbing, Heating & Fire Sprinkler Contractors for any plumbing contracting work.",
    localHazardQ: "What plumbing issues show up most frequently across Charlotte, the Triangle, and coastal NC?",
    localHazardA:
      "Piedmont red clay soil shifting and heavy tree roots break older sewer laterals in Charlotte, Raleigh, and Durham, while 1980s–1990s suburban neighborhoods still replace failure-prone gray polybutylene supply pipes. Along the Outer Banks and Wilmington coast, salt corrosion and storm drainage take the heaviest toll.",
    costDetail:
      "North Carolina plumbing companies typically charge $85–$150/hr across Charlotte, Raleigh–Durham, Greensboro, Asheville, and Wilmington.",
    permitSpecificQ: "Do North Carolina counties require inspections for water heater swaps and gas lines?",
    permitSpecificA:
      "Yes — NC county and municipal inspections departments require plumbing permits for water heater replacements, gas-line additions (including grills and generators), sewer replacements, and whole-house repipes.",
  },
  ND: {
    codeStandard: "North Dakota State Plumbing Code (UPC-based, enforced by the North Dakota State Plumbing Board)",
    licensingNuance:
      "North Dakota requires statewide Master and Journeyman Plumber licenses issued by the North Dakota State Plumbing Board, alongside North Dakota Contractor registration.",
    localHazardQ: "What extreme-winter plumbing safeguards are essential for North Dakota homes?",
    localHazardA:
      "Prolonged -20°F to -35°F Arctic cold snaps require frost-depth water mains buried 6 to 7+ feet down, heated crawlspaces/basements, correctly pitched frost-free exterior spigots, and dependable Red River Valley spring-flood sump and backwater-valve protection.",
    costDetail:
      "North Dakota plumbers average $85–$145/hr across Fargo, Bismarck, Grand Forks, and Minot.",
    permitSpecificQ: "Who handles plumbing permits and inspections in North Dakota?",
    permitSpecificA:
      "Major cities like Fargo, Bismarck, and Grand Forks administer local plumbing permits, while the North Dakota State Plumbing Board inspects installations in smaller municipalities and rural areas.",
  },
  OH: {
    codeStandard: "Ohio Plumbing Code (IPC with Ohio Board of Building Standards amendments)",
    licensingNuance:
      "Ohio has a split licensing system: commercial plumbing contractors must hold a statewide OCILB license, while residential plumbers are licensed and registered at the city or county level (such as Columbus, Cleveland, Cincinnati, and county health districts). Confirm active local municipal registration before hiring.",
    localHazardQ: "Why are clay sewer laterals and basement floor drains such frequent trouble spots in Ohio?",
    localHazardA:
      "Older inner-ring homes across Cleveland, Cincinnati, Columbus, Dayton, and Toledo commonly feature original vitrified clay or cast-iron sewer lines vulnerable to tree roots and frost heave, plus combined storm/sanitary sewer surges that flood basements without working sump pumps or backwater valves.",
    costDetail:
      "Ohio plumbing companies typically bill $85–$145/hr, making flat-rate drain clearing and water heater replacements competitively priced across Columbus, Cleveland, and Cincinnati.",
    permitSpecificQ: "Who inspects residential plumbing repairs in Ohio?",
    permitSpecificA:
      "Depending on where you live in Ohio, either your city building department or your County General Health District (common in suburban/rural Ohio counties) issues and inspects permits for water heaters, repipes, and sewer replacements.",
  },
  OK: {
    codeStandard: "International Plumbing Code (IPC) adopted statewide by the Oklahoma Uniform Building Code Commission",
    licensingNuance:
      "Oklahoma licenses Plumbing Contractors, Journeymen, and Apprentices statewide through the Oklahoma Construction Industries Board (CIB). Verify active CIB Contractor licensure and liability insurance before work begins.",
    localHazardQ: "Why do Oklahoma City and Tulsa homes experience frequent concrete slab leaks?",
    localHazardA:
      "Oklahoma's expansive red clay soil swells rapidly after heavy spring storms and contracts deeply during triple-digit summer droughts, shifting concrete slab foundations and stressing under-slab copper water lines and cast-iron drain pipes — alongside sudden winter ice-storm freezes.",
    costDetail:
      "Oklahoma plumbers average $80–$140/hr across Oklahoma City, Tulsa, Norman, and Edmond.",
    permitSpecificQ: "Are municipal permits required for water heater swaps and slab leak reroutes in Oklahoma?",
    permitSpecificA:
      "Yes — Oklahoma City, Tulsa, and surrounding suburbs require CIB-licensed contractors to pull municipal plumbing permits for water heater installs, gas pressure tests, slab reroutes, and main sewer replacements.",
  },
  OR: {
    codeStandard: "Oregon Plumbing Specialty Code (OPSC — UPC-based with strict water-efficiency and seismic provisions)",
    licensingNuance:
      "Oregon requires a dual verification: the company must hold an active Oregon Construction Contractors Board (CCB) registration (bonded & insured), AND every technician performing plumbing work must hold an Oregon Building Codes Division (BCD) Journeyman Plumber license.",
    localHazardQ: "How do Pacific Northwest rain and mature trees affect plumbing in Portland and western Oregon?",
    localHazardA:
      "Heavy fall-to-spring rainfall saturates soils around Portland, Eugene, and Salem, exposing aging terracotta and concrete side sewers to aggressive Douglas fir, cedar, and maple root intrusion and groundwater infiltration. Occasional East Gorge freezing winds also burst exposed crawlspace lines and exterior hose bibs.",
    costDetail:
      "Oregon plumbers generally charge $95–$165/hr across Portland Metro, Bend, Salem, and Eugene.",
    permitSpecificQ: "Do Oregon cities require permits for water heater replacements and side-sewer lining?",
    permitSpecificA:
      "Yes — Oregon municipalities (including Portland Permitting & Development) require permits for water heater replacements (including seismic strapping and thermal expansion), trenchless sewer lining/bursting, and whole-house repipes.",
  },
  PA: {
    codeStandard: "Pennsylvania Uniform Construction Code (IPC-based), with independent municipal codes in Philadelphia and Allegheny County",
    licensingNuance:
      "Pennsylvania does not issue a single statewide Master Plumber card — instead, residential contractors must hold a PA Attorney General Home Improvement Contractor (HIC) registration PLUS local municipal/county Master Plumber licenses where enforced (strictly required in Philadelphia and Allegheny County/Pittsburgh).",
    localHazardQ: "What plumbing issues are most common in Pennsylvania's historic homes?",
    localHazardA:
      "Century-old brick row houses in Philadelphia and hilly older homes in Pittsburgh frequently have corroded galvanized water pipes, cast-iron or terra-cotta sewer traps (including mandatory house traps in Philadelphia), steep hillside pressure spikes, and cold-weather burst pipes.",
    costDetail:
      "Pennsylvania plumbing rates average $90–$160/hr, with Philadelphia Main Line suburbs highest and Pittsburgh, Harrisburg, Allentown, and Erie slightly more moderate.",
    permitSpecificQ: "Why do Philadelphia and Pittsburgh have stricter plumbing rules than surrounding suburbs?",
    permitSpecificA:
      "Philadelphia (L&I) and Allegheny County Health Department enforce their own dedicated plumbing licensing exams, permit filings, and inspection standards — including specific rules on house traps, fresh-air inlets, and licensed Master Plumber sign-offs.",
  },
  RI: {
    codeStandard: "Rhode Island State Plumbing Code (IPC with Rhode Island amendments)",
    licensingNuance:
      "Rhode Island requires statewide Master Plumber (MP) and Journeyman Plumber (JP) licenses issued by the Rhode Island Department of Labor and Training (DLT), plus separate Pipefitter/Gas endorsements where applicable.",
    localHazardQ: "What plumbing challenges affect Providence and coastal Rhode Island homes?",
    localHazardA:
      "Historic New England multi-family triple-deckers and coastal cottages face a double challenge: salt-air corrosion on exterior fixtures and older copper lines along Narragansett Bay, plus deep winter freeze risk and legacy lead/brass supply pipes in older Providence and Pawtucket neighborhoods.",
    costDetail:
      "Rhode Island plumbers generally charge $95–$165/hr across Providence, Warwick, Cranston, and Newport.",
    permitSpecificQ: "Are municipal plumbing permits required for water heater and boiler replacements in Rhode Island?",
    permitSpecificA:
      "Yes — Rhode Island city and town building officials require licensed Master Plumbers to pull plumbing and mechanical permits for water heaters, boilers, gas lines, and fixture relocations.",
  },
  SC: {
    codeStandard: "International Plumbing Code (IPC) adopted statewide by the South Carolina Building Codes Council",
    licensingNuance:
      "South Carolina regulates contractors through SC LLR: jobs over $5,000 require a state Mechanical Contractor (PB — Plumbing) or Residential Plumber license, while smaller residential specialty jobs require Residential Specialty Plumbing registration and local business licenses.",
    localHazardQ: "How do South Carolina's coastal climate and clay Piedmont soils impact home plumbing?",
    localHazardA:
      "Lowcountry coastal cities (Charleston, Myrtle Beach, Hilton Head) contend with salt corrosion, high water tables, and older polybutylene repipes, while Upstate and Midlands homes (Greenville, Columbia) experience red-clay sewer shifts, tree-root blockages, and sudden winter freeze snaps on crawlspace piping.",
    costDetail:
      "South Carolina plumbing rates generally run $80–$145/hr across Charleston, Greenville, Columbia, and Myrtle Beach.",
    permitSpecificQ: "Do South Carolina counties require permits for water heaters and whole-house repipes?",
    permitSpecificA:
      "Yes — county and city building departments typically require plumbing permits for water heater replacements, gas-line extensions, sewer replacements, and whole-house repiping.",
  },
  SD: {
    codeStandard: "South Dakota State Plumbing Code (UPC-based, administered by the South Dakota State Plumbing Commission)",
    licensingNuance:
      "South Dakota requires statewide Plumbing Contractor and Journeyman Plumber licenses issued by the South Dakota State Plumbing Commission (Department of Labor & Regulation).",
    localHazardQ: "What plumbing issues happen most often in South Dakota's climate?",
    localHazardA:
      "Sub-zero northern Plains winters demand deep freeze-protected water mains, properly sloped frost-free spigots, and basement/crawlspace heat protection, while mineral-heavy groundwater across Sioux Falls and Rapid City requires water softeners and routine tank flushing to prevent scale buildup.",
    costDetail:
      "South Dakota plumbers typically bill $80–$140/hr across Sioux Falls, Rapid City, Aberdeen, and Brookings.",
    permitSpecificQ: "Who handles plumbing inspections in South Dakota?",
    permitSpecificA:
      "Larger cities like Sioux Falls and Rapid City operate municipal building inspection offices, while the South Dakota State Plumbing Commission inspects residential and commercial installations statewide outside local jurisdictions.",
  },
  TN: {
    codeStandard: "International Plumbing Code (IPC) adopted by local municipalities and counties across Tennessee",
    licensingNuance:
      "Tennessee uses job-size licensing thresholds through the Board for Licensing Contractors: jobs under $25,000 require a state Limited Licensed Plumber (LLP) or active county/city Master Plumber license (Nashville, Memphis, Knoxville, Chattanooga enforce local licenses), while projects $25,000+ require a full State Contractor (CMC-A) license.",
    localHazardQ: "How do Tennessee's limestone water and sudden winter freezes affect residential plumbing?",
    localHazardA:
      "Middle and East Tennessee sit on karst limestone producing moderately hard to hard water that builds tank sediment quickly, while mature hardwood root systems invade older clay sewers in Nashville, Memphis, and Knoxville. Sudden Arctic cold snaps also burst uninsulated crawlspace pipes and exterior spigots.",
    costDetail:
      "Tennessee plumbers generally charge $80–$145/hr, with high-growth Nashville/Williamson County at the upper end and Memphis, Knoxville, and Chattanooga slightly lower.",
    permitSpecificQ: "Do Nashville, Memphis, and Knoxville require permits for water heater swaps and gas work?",
    permitSpecificA:
      "Yes — Metro Nashville Codes, Memphis/Shelby County, Knox County, and Chattanooga require licensed local plumbers to permit water heaters, gas lines, sewer replacements, and whole-house repipes.",
  },
  TX: {
    codeStandard: "IPC or UPC adopted at the city level, backed by strict statewide Texas State Board of Plumbing Examiners (TSBPE) regulation",
    licensingNuance:
      "Texas enforces one of the clearest statewide rules in America: every plumbing company MUST be affiliated with a licensed Responsible Master Plumber (RMP) who maintains an active Certificate of Insurance on file with TSBPE, and all field workers must hold an active TSBPE Master, Journeyman, Tradesman, or Apprentice card.",
    localHazardQ: "Why are concrete slab leaks, hard water, and winter freeze bursts the 'big three' Texas plumbing issues?",
    localHazardA:
      "Expansive blackland clay across Houston, Dallas–Fort Worth, Austin, and San Antonio swells and shrinks seasonally, fracturing under-slab copper water lines and cast-iron drains. Hard Edwards/limestone aquifers calcify water heaters quickly, and attic-routed PEX/copper lines in Texas homes remain acutely vulnerable during hard winter freezes like 2021.",
    costDetail:
      "Texas plumbing companies average $85–$160/hr (or flat-rate menu pricing), with Austin and Dallas–Fort Worth suburbs slightly higher than smaller Texas markets.",
    permitSpecificQ: "Why do Texas cities strictly enforce gas 'green tag' tests and water heater permits?",
    permitSpecificA:
      "Texas municipalities (Houston, Dallas, Austin, San Antonio, Fort Worth) require RMP-pulled plumbing permits for water heater replacements (checking pan drains, T&P piping, and combustion air) and witnessed pressure tests before Atmos Energy or CenterPoint will unlock a gas meter.",
  },
  UT: {
    codeStandard: "International Plumbing Code (IPC) with Utah state amendments",
    licensingNuance:
      "Utah requires both a state S210 Plumbing Contractor license AND individual Master or Journeyman Plumber licenses issued by the Utah Division of Professional Licensing (DOPL).",
    localHazardQ: "How do Utah's hard Wasatch water and foothill elevation changes affect home plumbing?",
    localHazardA:
      "Northern Utah groundwater along the Wasatch Front routinely hits 12–20+ gpg hardness, making whole-house water softeners and tankless descaling essential. In addition, sloped foothill subdivisions in Salt Lake, Utah, and Davis counties experience high static street water pressure (90–130 PSI), meaning failing pressure-reducing valves (PRVs) frequently trigger leaks.",
    costDetail:
      "Utah plumbers generally run $85–$150/hr across Salt Lake City, Provo–Orem, Ogden, and St. George, with Park City resort areas higher.",
    permitSpecificQ: "Are city permits needed for water softeners, tankless heaters, and gas lines in Utah?",
    permitSpecificA:
      "Yes — most Utah municipalities require plumbing permits for tank/tankless water heaters, gas-line extensions, main sewer replacements, and basement bathroom rough-ins (which are extremely common in Utah homes).",
  },
  VT: {
    codeStandard: "Vermont Plumbing Rules (IPC with Vermont Division of Fire Safety amendments)",
    licensingNuance:
      "Vermont licenses Master and Journeyman Plumbers statewide through the Vermont Division of Fire Safety — Plumbers' Examining Board.",
    localHazardQ: "What winter and rural-well plumbing challenges are unique to Vermont homes?",
    localHazardA:
      "Extended sub-zero Green Mountain winters put unheated cellars, seasonal cabins, hydronic heating loops, and exterior sillcocks at continuous freeze risk. Private wells across rural Vermont frequently carry hard minerals, iron, and manganese that foul water heaters and pressure tanks without filtration.",
    costDetail:
      "Vermont plumbers typically charge $90–$155/hr across Burlington, Montpelier, Rutland, and ski-country towns.",
    permitSpecificQ: "When does Vermont require a state plumbing permit?",
    permitSpecificA:
      "State plumbing permits through the Division of Fire Safety apply to all public/commercial buildings and multi-family properties, while single-family owner-occupied homes still follow local municipal zoning/wastewater rules and Vermont Plumbing Code safety standards.",
  },
  VA: {
    codeStandard: "Virginia Uniform Statewide Building Code (USBC — IPC-based)",
    licensingNuance:
      "Virginia requires BOTH a DPOR Contractor license (Class C up to $10,000; Class B up to $120,000; Class A unlimited, carrying the Plumbing specialty) AND a DPOR Master/Journeyman Tradesman Plumber certification.",
    localHazardQ: "Why do Northern Virginia and Tidewater homes frequently schedule whole-house PEX repipes?",
    localHazardA:
      "Thousands of 1980s and early-1990s townhouses and single-family homes across Northern Virginia (Fairfax, Loudoun, Prince William), Richmond, and Hampton Roads were plumbed with gray polybutylene pipe — which insurers and buyers increasingly require replacing with PEX-A or copper. Coastal Tidewater homes also face high water tables and salt humidity.",
    costDetail:
      "Virginia plumbing rates range from $90–$160/hr, with Northern Virginia (Arlington, Alexandria, Fairfax) near the top and Richmond, Virginia Beach, and Roanoke more moderate.",
    permitSpecificQ: "Are county permits required for water heaters, gas lines, and polybutylene repipes in Virginia?",
    permitSpecificA:
      "Yes — under Virginia USBC, counties and independent cities require plumbing permits for water heater replacements, gas-line repairs/additions, whole-house repiping, and underground water/sewer replacements.",
  },
  WA: {
    codeStandard: "Washington State Plumbing Code (UPC with Washington amendments)",
    licensingNuance:
      "Washington enforces strict dual oversight through the Department of Labor & Industries (L&I): the company must hold a registered Plumbing Contractor license (bonded & insured), AND technicians must carry an active L&I Journey Level (PL01) or Residential Specialty (PL02) Plumber certificate.",
    localHazardQ: "What plumbing issues hit Western Washington vs. Eastern Washington homes?",
    localHazardA:
      "In Seattle, Tacoma, and Bellevue, saturated soils and towering evergreens invade older clay and concrete side sewers, while seismic code requires strapped water heaters. East of the Cascades (Spokane, Tri-Cities, Yakima), cold desert winters burst exterior spigots and hard groundwater scales water heaters faster.",
    costDetail:
      "Washington plumbers average $100–$175/hr, with Seattle/King County and Bellevue at the upper end and Spokane, Vancouver, and Yakima lower.",
    permitSpecificQ: "Do Washington cities require separate permits for side-sewer repairs and water heaters?",
    permitSpecificA:
      "Yes — Seattle (SDCI) and surrounding Washington cities require dedicated side-sewer permits (often performed by registered side-sewer contractors) as well as plumbing permits for water heater installs, repipes, and backflow assemblies.",
  },
  WV: {
    codeStandard: "International Plumbing Code (IPC) adopted under the West Virginia State Building Code",
    licensingNuance:
      "West Virginia requires both a West Virginia Contractor License (Plumbing classification) AND individual Master or Journeyman Plumber certifications issued through the West Virginia Division of Labor.",
    localHazardQ: "How do Appalachian terrain and winter freezes affect West Virginia plumbing?",
    localHazardA:
      "Steep hillside neighborhoods around Charleston, Morgantown, and Huntington create dramatic water-pressure swings from valley floor to ridge — causing frequent PRV failures and pipe stress. Cold Appalachian winters also burst crawlspace supply lines and older galvanized branches.",
    costDetail:
      "West Virginia plumbing companies generally charge $75–$135/hr across Charleston, Huntington, Morgantown, and Parkersburg.",
    permitSpecificQ: "Do West Virginia cities require permits for major sewer, gas, and water heater work?",
    permitSpecificA:
      "Incorporated municipalities such as Charleston, Morgantown, and Wheeling require WV-licensed plumbers to pull local permits for water heater replacements, gas-line pressure tests, sewer taps, and fixture additions.",
  },
  WI: {
    codeStandard: "Wisconsin Uniform Plumbing Code (SPS 381–387 — a dedicated, rigorously enforced state code)",
    licensingNuance:
      "Wisconsin requires statewide Master Plumber and Journeyman Plumber credentials issued by the Wisconsin Department of Safety and Professional Services (DSPS). Only a licensed Master Plumber may design, supervise, and pull permits for plumbing installations.",
    localHazardQ: "What winter and basement plumbing challenges matter most to Wisconsin homeowners?",
    localHazardA:
      "Severe sub-zero Wisconsin winters freeze exterior sillcocks, uninsulated rim joists, and shallow lines, while heavy spring snowmelt across Milwaukee, Madison, and Green Bay puts relentless demand on basement sump pumps, crock basins, and battery backups. Hard glacial groundwater also requires well-maintained softeners.",
    costDetail:
      "Wisconsin plumbing companies average $85–$150/hr across Milwaukee, Madison, Green Bay, and the Fox Valley.",
    permitSpecificQ: "Does Wisconsin enforce lead service line replacements and municipal plumbing permits?",
    permitSpecificA:
      "Yes — cities including Milwaukee and Madison run active Lead Service Line Replacement programs, and Wisconsin municipalities require DSPS-licensed Master Plumbers to permit water heaters, sewer laterals, water softeners, and basement bathrooms.",
  },
  WY: {
    codeStandard: "International Plumbing Code (IPC) or UPC enforced locally by Wyoming municipalities",
    licensingNuance:
      "Wyoming does not operate a single statewide residential plumbing licensing board — instead, Master and Journeyman plumbers are licensed directly by cities and towns (such as Cheyenne, Casper, Laramie, Gillette, and Jackson). Always confirm an active local municipal Master Plumber license.",
    localHazardQ: "How do Wyoming's high-altitude deep freezes and mineral water affect home plumbing?",
    localHazardA:
      "Extreme winter cold snaps (-20°F to -35°F) combined with fierce wind chill freeze poorly insulated crawlspaces, garage water lines, and frost-free hose bibs quickly, while mineral-rich groundwater accelerates water heater sediment and valve wear.",
    costDetail:
      "Wyoming plumbing rates average $85–$145/hr across Cheyenne, Casper, and Laramie, with Jackson Hole/Teton County running noticeably higher due to resort-market labor costs.",
    permitSpecificQ: "How do homeowners verify plumbing permits in Wyoming?",
    permitSpecificA:
      "Check directly with your city building department (Cheyenne, Casper, Laramie, Sheridan, or Jackson) — municipal permits and inspections are required for water heaters, gas lines, sewer repairs, and new rough-ins.",
  },
};

export function getStatePageFaqs(params: {
  stateName: string;
  stateCode: string;
  cityCount: number;
  totalListings: number;
  topCityNames: string[];
}): FaqItem[] {
  const { stateName, stateCode, cityCount, totalListings, topCityNames } = params;
  const code = stateCode.toUpperCase();
  const guide = getStatePlumbingGuide(code);
  const profile = STATE_FAQ_PROFILES[code];

  if (!profile || !guide) return [];

  const citySummary =
    topCityNames.length >= 3
      ? `${topCityNames.slice(0, 3).join(", ")}${topCityNames.length > 3 ? `, and ${topCityNames[3]}` : ""}`
      : topCityNames.join(" and ");

  return [
    {
      q: `How do I verify a plumbing contractor's license in ${stateName}?`,
      a: `${profile.licensingNuance} Before approving work, ask for the company's license number and confirm active standing through the ${guide.boardName}.`,
    },
    {
      q: `What plumbing code applies in ${stateName}, and what do local plumbers charge per hour?`,
      a: `${stateName} follows the ${profile.codeStandard}. ${profile.costDetail} After-hours, weekend, or holiday emergency dispatch generally adds a $75–$175 call-out fee or 1.35×–1.6× rate multiplier.`,
    },
    {
      q: profile.localHazardQ,
      a: profile.localHazardA,
    },
    {
      q: profile.permitSpecificQ,
      a: profile.permitSpecificA,
    },
    {
      q: `Which ${stateName} cities have the most local plumbing companies listed on PlumbingCompanies.online?`,
      a: `We currently verify ${fmt(totalListings)} strictly local plumbing companies across ${fmt(cityCount)} ${
        cityCount === 1 ? "jurisdiction" : "cities"
      } in ${stateName}${
        citySummary ? `, led by major markets including ${citySummary}` : ""
      }. Every listing is verified to have an actual physical address inside its city — never padded with out-of-area contractors.`,
    },
  ];
}
