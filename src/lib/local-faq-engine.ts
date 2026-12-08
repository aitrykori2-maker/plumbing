import type { BusinessListing, City } from "@/types/directory";
import type { CityMoneyService } from "@/lib/plumbing-services";
import type { FaqItem } from "@/lib/service-guide-faqs";
import { getMetroLocalProfile } from "@/lib/metro-local-profiles";
import { getStatePlumbingGuide } from "@/lib/state-plumbing-guides";
import { fmt } from "@/lib/format";

type ClimateZone =
  | "arctic_freeze"
  | "great_lakes_midwest"
  | "northeast_historic"
  | "piedmont_appalachian"
  | "gulf_coastal_wet"
  | "sunbelt_clay_slab"
  | "desert_hard_water"
  | "mountain_pacific";

function cleanText(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function cleanFaqs(items: FaqItem[]): FaqItem[] {
  return items.map(({ q, a }) => ({ q: cleanText(q), a: cleanText(a) }));
}

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick<T>(arr: readonly T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function getClimateZone(city: City): ClimateZone {
  const sc = city.stateCode.toUpperCase();
  if (["AK", "MN", "ND", "SD", "MT", "WY", "ME", "VT", "NH"].includes(sc)) return "arctic_freeze";
  if (sc === "WI" || (sc === "MI" && city.lat >= 43.3) || (sc === "NY" && city.lat >= 42.6)) {
    return "arctic_freeze";
  }
  if (["IL", "IN", "OH", "IA", "MO", "NE", "KS", "MI"].includes(sc)) return "great_lakes_midwest";
  if (["MA", "CT", "RI", "NY", "NJ", "PA", "DC", "MD", "DE"].includes(sc)) {
    return "northeast_historic";
  }
  if (["FL", "LA", "MS", "HI"].includes(sc)) return "gulf_coastal_wet";
  if (sc === "TX" && city.lat <= 30.3 && city.lon >= -98.0) return "gulf_coastal_wet";
  if (["TX", "OK"].includes(sc)) return "sunbelt_clay_slab";
  if (["AZ", "NV", "NM", "UT"].includes(sc)) return "desert_hard_water";
  if (sc === "CA" && city.lat <= 35.5 && city.lon >= -118.2) return "desert_hard_water";
  if (["CO", "ID", "WA", "OR", "CA"].includes(sc)) return "mountain_pacific";
  return "piedmont_appalachian";
}

function countByRegex(listings: BusinessListing[], rx: RegExp): number {
  return listings.filter((b) => rx.test(`${b.name} ${b.categories.join(" ")} ${b.openingHours ?? ""}`)).length;
}

function extractTopZips(listings: BusinessListing[], limit = 3): string[] {
  const counts = new Map<string, number>();
  for (const b of listings) {
    if (!b.address) continue;
    const m = b.address.match(/\b(\d{5})(?:-\d{4})?\b/);
    if (m) counts.set(m[1], (counts.get(m[1]) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([z]) => z);
}

function joinNatural(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

interface RegionalHazardCopy {
  zoneLabel: string;
  cityQuestionVariants: ((place: string, cityName: string, countyPart: string) => string)[];
  cityAnswer: (place: string, cityName: string, stateName: string, countyPart: string) => string;
  waterHeaterAngle: (cityName: string, stateName: string) => { q: string; a: string };
  sewerAngle: (cityName: string, stateName: string) => { q: string; a: string };
  leakAngle: (cityName: string, stateName: string) => { q: string; a: string };
  drainAngle: (cityName: string, stateName: string) => { q: string; a: string };
  emergencyAngle: (cityName: string, stateName: string) => { q: string; a: string };
  gasAngle: (cityName: string, stateName: string) => { q: string; a: string };
}

const ZONE_COPY: Record<ClimateZone, RegionalHazardCopy> = {
  arctic_freeze: {
    zoneLabel: "deep-freeze northern climate",
    cityQuestionVariants: [
      (p) => `What winter freeze protection upgrades do plumbers recommend most in ${p}?`,
      (_, c) => `Why do exterior faucets and crawlspace lines burst so often during ${c} winters?`,
      (p) => `How should homeowners in ${p} prepare basements and pipes before sub-zero cold snaps?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Homes in ${p}${countyPart} contend with deep northern frost lines and prolonged sub-zero cold snaps. Local ${st} plumbers consistently emphasize four high-ROI safeguards: replacing short outdoor spigots with 10- to 12-inch frost-free sillcocks pitched downward, air-sealing basement rim joists behind kitchen and bath walls, insulating garage-adjacent supply pipes, and installing a battery-backup sump pump before heavy spring snowmelt.`,
    waterHeaterAngle: (c, st) => ({
      q: `How does cold incoming winter groundwater affect tankless water heater sizing in ${c}?`,
      a: `In ${st}, winter municipal or well tap water frequently drops to 38°F–45°F — requiring a 75°F–80°F temperature rise to reach 120°F at the shower. That cuts real-world tankless GPM output by roughly 30%–40% compared to warm southern states, so ${c} plumbers typically recommend 180,000–199,000 BTU condensing gas units (or high-recovery storage tanks) for homes running two showers simultaneously.`,
    }),
    sewerAngle: (c) => ({
      q: `Can sewer line repairs or trenchless lining still be done in ${c} when the ground is frozen?`,
      a: `Yes — trenchless CIPP epoxy lining is actually popular in cold ${c} winters because technicians access the pipe through an interior basement cleanout or one compact hydro-excavated pit rather than trenching frozen yards. When excavation is required below the frost line, contractors use ground-thawing heaters or wait for thaw if temporary hydro-jetting restores safe flow.`,
    }),
    leakAngle: (c) => ({
      q: `Why do hidden pipe leaks often show up right after a thaw in ${c}?`,
      a: `Ice plugs expand inside split copper or PEX-adjacent fittings and temporarily seal the crack while frozen. The moment temperatures climb above 32°F, the ice plug melts and pressurized water sprays inside wall cavities, rim joists, or finished basement ceilings. Shut off the main valve immediately and call a ${c} leak specialist to locate all freeze splits before turning water back on.`,
    }),
    drainAngle: (c) => ({
      q: `Why do basement floor drains and main lines back up during spring snowmelt in ${c}?`,
      a: `Heavy snowmelt saturates soil around foundations and pushes groundwater into aging clay sewer joints and perimeter drain tiles. When partial grease or tree-root buildup narrows a ${c} main lateral, spring meltwater pushes the drain over the edge — making pre-spring snaking or hydro jetting and sump checkups a smart preventive move.`,
    }),
    emergencyAngle: (c) => ({
      q: `What should I do first if a pipe freezes or bursts overnight in ${c}?`,
      a: `Close your home's main water shutoff valve immediately (typically along the front foundation wall in the basement or utility room), open the lowest cold faucet to relieve pressure, and turn off the water heater if draining the house. Never use an open-flame propane torch to thaw frozen pipes inside walls — call a 24/7 ${c} emergency plumber with safe electric pipe-thawing gear.`,
    }),
    gasAngle: (c) => ({
      q: `Why are gas line pressure checks critical before peak heating season in ${c}?`,
      a: `Cold ${c} winters put maximum simultaneous BTU demand on residential gas piping as furnaces, boilers, tankless water heaters, and standby generators all fire together. Undersized trunks cause pressure drops and burner lockouts, while outdoor meter-riser frost heave can loosen unions — making professional leak and BTU load testing essential.`,
    }),
  },

  great_lakes_midwest: {
    zoneLabel: "Midwest basement & hard-water belt",
    cityQuestionVariants: [
      (p) => `What basement and hard-water plumbing issues are most common in ${p}?`,
      (_, c) => `Why do ${c} homeowners frequently need sump pump backups and sewer camera scopes?`,
      (p) => `How do seasonal Midwest freezes and mineral water affect plumbing in ${p}?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Across ${p}${countyPart}, three regional conditions drive most service calls: mineral-rich Midwest groundwater that scales water heaters and clogs shower cartridges without regular flushing or softening; older vitrified clay yard sewers prone to tree-root intrusion; and heavy spring thunderstorms that push basement sump pumps, sewage ejectors, and backwater valves to their limits.`,
    waterHeaterAngle: (c, st) => ({
      q: `Why do water heaters in ${c} start popping and lose capacity after just 4–6 years?`,
      a: `Hard ${st} groundwater precipitates calcium and magnesium sediment onto the bottom of gas and electric tanks. That chalky layer traps steam bubbles underneath (causing loud popping/rumbling sounds), insulates the burner, and overheats the tank lining. Annual draining/flushing and checking the anode rod around year 4 extends tank life past 10–12 years.`,
    }),
    sewerAngle: (c) => ({
      q: `How do I know if my ${c} main sewer backup is tree roots vs. a collapsed clay pipe?`,
      a: `Both symptoms look identical from the basement floor drain. After clearing standing water with a sectional cable or hydro jetter, ask your ${c} sewer specialist to push a 512 Hz fiber-optic camera down the cleanout and give you the recorded video. Root tendrils entering intact joints can be hydro-jetted or CIPP-lined, while collapsed tiles or deep soil bellies require spot excavation or pipe bursting.`,
    }),
    leakAngle: (c) => ({
      q: `Where do hidden water leaks most commonly hide in ${c} homes?`,
      a: `In ${c}'s full-basement and split-level homes, the top hidden culprits are silent toilet flappers, weeping basement rim-joist hose bibs damaged by winter freezes, corroded galvanized horizontal branches inside finished drywall ceilings, and underground main service lines shifting in freeze-thaw clay soils.`,
    }),
    drainAngle: (c) => ({
      q: `When is hydro jetting worth the extra cost over standard drain snaking in ${c}?`,
      a: `Standard mechanical snaking ($125–$275) clears routine hair clogs or simple obstructions cleanly. If your ${c} kitchen line keeps backing up from years of hardened cooking grease — or if mature neighborhood trees repeatedly clog your 4-inch main clay sewer — 3,500–4,000 PSI hydro jetting scours the entire pipe wall clean rather than punching a temporary hole.`,
    }),
    emergencyAngle: (c) => ({
      q: `What causes the biggest surges in 24/7 emergency plumbing calls in ${c}?`,
      a: `Two weather events trigger immediate spikes across ${c}: sharp sub-zero winter cold fronts that split uninsulated outdoor faucets and garage-wall lines, and heavy Midwest rainstorms that knock out power to basement sump pumps or surcharge neighborhood sewers. Having a local 24/7 plumber's number ready saves crucial minutes.`,
    }),
    gasAngle: (c) => ({
      q: `When adding a basement gas fireplace, stove, or standby generator in ${c}, what must a plumber check?`,
      a: `Before tapping an existing basement black-iron gas trunk, a licensed ${c} plumber calculates total connected BTU load across your furnace, water heater, and new equipment, verifies pipe sizing and sediment traps, pulls the municipal permit, and runs a witnessed pressure test for code approval.`,
    }),
  },

  northeast_historic: {
    zoneLabel: "older Northeast housing & hydronic corridor",
    cityQuestionVariants: [
      (p) => `What plumbing issues show up most often in older homes around ${p}?`,
      (_, c) => `How do aging cast-iron stacks and winter freezes affect plumbing repairs in ${c}?`,
      (p) => `What should homeowners in ${p} check before repiping or replacing a water heater?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Older housing stock around ${p}${countyPart} frequently mixes century-old cast-iron waste stacks, brass or galvanized water branches that lose flow over decades, hydronic/steam heating equipment, and tight basement/wall chases. Hiring a licensed ${st} plumber experienced with older residential construction prevents unnecessary plaster/tile tear-out and ensures strict code compliance.`,
    waterHeaterAngle: (c, st) => ({
      q: `Should ${c} homeowners upgrade from a boiler-fed indirect tank or standard tank to a condensing tankless unit?`,
      a: `Many ${st} homes heat domestic hot water via an indirect storage tank piped off a hydronic boiler — which delivers high flow and lasts 15–20+ years when the boiler runs year-round. If you're replacing a standalone atmospheric gas tank, a condensing tankless or heat-pump water heater saves fuel, though ${c} winter incoming water (~42°F) requires proper BTU sizing.`,
    }),
    sewerAngle: (c) => ({
      q: `Why do pre-1960 homes in ${c} suffer recurring main sewer backups and basement odors?`,
      a: `Vintage cast-iron house traps, aging clay street laterals invaded by mature tree roots, and corroded cast-iron basement floor drains are the leading culprits across ${c}. A sewer camera scope reveals whether descaling and CIPP pipe lining can restore the existing barrel without tearing up front steps or sidewalks.`,
    }),
    leakAngle: (c) => ({
      q: `How do leak specialists find concealed leaks behind plaster walls or radiators in ${c} homes?`,
      a: `Non-invasive infrared thermal imaging and acoustic listening gear let ${c} leak pros trace dripping vertical risers, weeping radiator shutoff valves, and pinhole copper leaks behind lath-and-plaster walls — keeping demolition to a single small access opening instead of tearing down an entire wall.`,
    }),
    drainAngle: (c) => ({
      q: `Why do older bathtubs and kitchen sinks in ${c} clog again quickly after DIY chemicals?`,
      a: `Pre-1960 ${c} homes often have cast-iron drum traps or rough, scaled horizontal cast-iron branch arms that snag hair, soap scum, and grease. Caustic store-bought drain acids can actually eat through old brass slip-nuts and corroded trap walls — mechanical cabling through the overflow or mini hydro-jetting clears the line safely.`,
    }),
    emergencyAngle: (c) => ({
      q: `When a pipe bursts or a boiler/water heater leaks in ${c}, how can I limit damage before the plumber arrives?`,
      a: `Locate and close the main shutoff valve where the water service enters your basement or crawlspace (ideally upgraded to a smooth 1/4-turn brass ball valve rather than a stiff old gate valve), turn off power or gas to the water heater, and open a basement utility sink to drain upper floors while waiting for your 24/7 ${c} plumber.`,
    }),
    gasAngle: (c) => ({
      q: `Why do gas-line repairs in ${c} require strict pressure testing before the utility turns service back on?`,
      a: `Northeast gas utilities enforce zero-tolerance leak standards: once a meter is locked for an odor call or a new appliance line is added, a licensed ${c} plumber/gas fitter must isolate the piping, pass a calibrated municipal pressure test, and submit inspector sign-off before gas flows again.`,
    }),
  },

  piedmont_appalachian: {
    zoneLabel: "clay-soil & crawlspace Southeast/Mid-Atlantic region",
    cityQuestionVariants: [
      (p) => `What regional plumbing problems affect crawlspace and clay-soil homes in ${p}?`,
      (_, c) => `Why do ${c} homeowners frequently schedule polybutylene repipes and root-clearing calls?`,
      (p) => `How do red-clay soils and winter cold snaps impact home plumbing in ${p}?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Across ${p}${countyPart}, seasonal shifts in clay soil and dense hardwood/pine root systems stress buried yard sewer laterals, while vented crawlspaces leave older copper, CPVC, or 1980s–90s gray polybutylene supply lines exposed during sudden ${st} Arctic cold snaps. Proactively checking static water pressure (keeping it under 65 PSI) and insulating crawlspace lines avoids most surprise floods.`,
    waterHeaterAngle: (c) => ({
      q: `What should ${c} homeowners check when replacing a garage, crawlspace, or attic water heater?`,
      a: `Confirm your licensed ${c} plumber installs a properly piped aluminum drain pan (critical for attic or upper-floor closets), a code-compliant thermal expansion tank, a new 1/4-turn brass shutoff valve, and proper combustion-air/flue venting — and pulls the required local permit so home-sale inspections stay clean.`,
    }),
    sewerAngle: (c) => ({
      q: `How do ${c} clay soils and mature trees damage residential sewer laterals?`,
      a: `Clay soils expand when soaked by heavy rains and shrink during dry spells, flexing older clay, cast-iron, and thin-wall PVC sewer joints until tiny cracks open. Tree roots rapidly colonize those damp joints — making a sewer camera video the smartest first step before deciding between hydro jetting, spot repair, or trenchless CIPP lining.`,
    }),
    leakAngle: (c) => ({
      q: `Why do homes built in ${c} during the 1980s and 1990s experience sudden pipe leaks?`,
      a: `Many ${c}-area homes built between 1978 and 1995 were plumbed with gray polybutylene (PB) pipe — both underground from the street meter and inside walls. Municipal chloramines oxidize PB internally until pipes split without warning; if your home still has gray PB lines, ask a ${c} leak specialist to compare a spot fix against a full PEX-A repipe.`,
    }),
    drainAngle: (c) => ({
      q: `Why do slow kitchen drains and gurgling toilets often signal a main-line issue in ${c}?`,
      a: `When only one sink drains slowly, the clog is usually local grease or hair near the P-trap. If flushing a toilet makes a nearby shower gurgle or pushes water up a downstairs tub in your ${c} home, the blockage sits deeper in the main building drain or yard lateral — requiring a full-size rooter cable or hydro jetter.`,
    }),
    emergencyAngle: (c) => ({
      q: `What causes most sudden emergency plumber dispatches in ${c}?`,
      a: `Brief winter hard freezes bursting exposed crawlspace pipes and exterior hose bibs, failing attic or garage water heaters, sudden polybutylene supply splits, and main sewer backups after heavy rainstorms account for the bulk of 24/7 emergency calls in ${c}.`,
    }),
    gasAngle: (c) => ({
      q: `What permits and safety checks are needed when running a new gas line in ${c}?`,
      a: `Whether adding a gas range, outdoor BBQ grill, tankless water heater, or whole-home standby generator, a licensed ${c} plumber calculates total BTU load, installs rigid black iron or properly bonded CSST with dedicated shutoffs and sediment traps, and completes a municipal pressure-test inspection.`,
    }),
  },

  gulf_coastal_wet: {
    zoneLabel: "high-water-table & coastal humid climate",
    cityQuestionVariants: [
      (p) => `How do high water tables and coastal humidity affect plumbing systems in ${p}?`,
      (_, c) => `Why are under-slab cast-iron drains and attic repipes so common in ${c}?`,
      (p) => `What plumbing upgrades help ${p} homes withstand storms, corrosion, and soil shifting?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Homes around ${p}${countyPart} operate in warm, humid coastal conditions with high groundwater tables and sandy or alluvial soils. In pre-1975 slab homes, buried cast-iron drain pipes corrode steadily along the bottom wall ('channeling'), while salt-laden humidity wears out exterior hose bibs, brass valves, and outdoor tankless cabinets. Overhead PEX-A repiping and trenchless CIPP drain lining are among the most common ${st} upgrades.`,
    waterHeaterAngle: (c) => ({
      q: `How do coastal humidity and groundwater minerals affect water heaters in ${c}?`,
      a: `High ambient humidity corrodes exterior and garage tank jackets faster, while aquifer minerals and trace sulfates create sediment knocking or hot-water sulfur odors. Flushing storage tanks yearly, installing a drain pan with leak alarm (especially in attics/closets), and switching to a powered or zinc-aluminum anode rod prevents premature failure in ${c}.`,
    }),
    sewerAngle: (c) => ({
      q: `How can ${c} homeowners fix deteriorating under-slab cast-iron drains without destroying tile floors?`,
      a: `Instead of saw-cutting through tile or terrazzo across multiple rooms, ${c} sewer specialists first run an HD video camera to measure pipe integrity. Where the pipe barrel still holds grade, hydro-jet descaling followed by structural CIPP epoxy lining seals the line from end to end; where pipes have collapsed or sunk into bellies, perimeter tunneling preserves indoor flooring.`,
    }),
    leakAngle: (c) => ({
      q: `Why do concrete slab water leaks in ${c} often get fixed by rerouting overhead in PEX?`,
      a: `Warm, mineral-rich groundwater and shifting sandy/alluvial soil beneath ${c} concrete slabs accelerate pinhole corrosion on 20- to 40-year-old buried copper supply lines. Rerouting the leaking hot or cold branch overhead through the attic in flexible PEX-A eliminates jackhammering finished floors and permanently bypasses corrosive slab soil.`,
    }),
    drainAngle: (c) => ({
      q: `Why do ${c} homes see recurring slow drains and sewer gnats even after snaking?`,
      a: `In older coastal slab homes, corroded cast-iron drain pipes develop heavy internal rust scale ('tuberculation') that snags toilet paper and grease like Velcro. Standard snaking pokes a narrow hole that closes back up in weeks — chain descaling and hydro jetting restore smooth flow and tell you if lining is needed.`,
    }),
    emergencyAngle: (c) => ({
      q: `What emergency plumbing failures hit ${c} homes most often during storm season or rare freezes?`,
      a: `Torrential tropical rain saturating yards and backing up compromised sewer lines, sudden failures on aging attic or garage water heaters, and unexpected winter cold fronts splitting uninsulated outdoor or attic pipes drive peak 24/7 dispatch demand in ${c}.`,
    }),
    gasAngle: (c) => ({
      q: `What should ${c} homeowners plan for when piping natural gas or propane to a storm standby generator?`,
      a: `Whole-home standby generators consume 200,000–300,000+ BTU/hr — far more than a stove or water heater. A licensed ${c} gas plumber verifies whether your street gas meter needs an upgrade, sizes corrosion-protected underground PE or bonded CSST piping properly, and pulls the required municipal pressure-test permit.`,
    }),
  },

  sunbelt_clay_slab: {
    zoneLabel: "expansive-clay slab & freeze-snap Sunbelt region",
    cityQuestionVariants: [
      (p) => `Why do expansive clay soils and attic pipes cause so many plumbing calls in ${p}?`,
      (_, c) => `What should ${c} homeowners know about concrete slab leaks and winter freeze protection?`,
      (p) => `How do hard water and shifting clay foundations impact home plumbing in ${p}?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Across ${p}${countyPart}, seasonal moisture swings in expansive clay soil move concrete slab foundations enough to fracture under-slab copper water lines and cast-iron sewer pipes. At the same time, ${st} hard water builds rapid tank sediment, and unconditioned attic piping stays vulnerable during sudden winter Arctic cold fronts — making PEX-A rerouting, annual tank flushing, and accessible main shutoffs top priorities.`,
    waterHeaterAngle: (c) => ({
      q: `Why do attic water heaters in ${c} require extra leak protection and regular flushing?`,
      a: `Many ${c} homes house one or two 50-gallon water heaters directly in the attic above bedrooms and hallways. Hard local mineral water builds sediment that overheats tank bottoms and shortens lifespan to 7–10 years; pairing annual flushes with a properly sloped metal drain pan, an automatic shutoff pan alarm, and an expansion tank prevents devastating ceiling collapses.`,
    }),
    sewerAngle: (c) => ({
      q: `What is a hydrostatic sewer test, and why do ${c} plumbers and home buyers use it?`,
      a: `Because shifting clay soil frequently cracks cast-iron drains hidden beneath ${c} concrete slabs, plumbers plug the main sewer cleanout and fill the under-slab drain system with water up to slab level. If the water level drops, a camera inspection locates the exact under-slab break so you can compare perimeter tunneling vs. trenchless CIPP lining.`,
    }),
    leakAngle: (c) => ({
      q: `How do ${c} leak detection specialists find a hot-water slab leak without breaking concrete?`,
      a: `Specialists isolate the hot and cold manifolds, inject safe tracer gas or pressurized air if needed, and sweep the floor with electronic acoustic listening equipment and infrared thermal cameras. Once pinpointed to within inches, you can choose between a localized slab break, perimeter tunneling, or a cleaner overhead PEX-A reroute.`,
    }),
    drainAngle: (c) => ({
      q: `Why do ${c} kitchen and main drains clog repeatedly after heavy clay-soil dry spells?`,
      a: `During triple-digit summer droughts, shrinking clay soil pulls older yard sewer joints slightly out of alignment ('offsets') and invites deep tree roots searching for moisture. Combining hydro jetting with a quick camera video confirms whether you just had a grease plug or an offset pipe catching debris.`,
    }),
    emergencyAngle: (c) => ({
      q: `How can ${c} homeowners minimize flood damage during a sudden winter freeze burst?`,
      a: `Know exactly where your house shutoff valve (or curbside water-meter key) is BEFORE freezing weather hits. If an attic or exterior-wall pipe splits in ${c}, shutting off the main immediately and opening exterior hose bibs to relieve pressure keeps ceilings intact until a 24/7 licensed plumber arrives.`,
    }),
    gasAngle: (c) => ({
      q: `What triggers a mandatory city 'green tag' gas pressure test in ${c}?`,
      a: `Whenever your local gas utility locks a meter for a detected leak — or whenever you extend gas lines for a tankless water heater, outdoor kitchen, or standby generator — a licensed ${c} Master Plumber must pull a city permit, test the full gas system on an air gauge, and pass municipal inspection so the utility can unlock service.`,
    }),
  },

  desert_hard_water: {
    zoneLabel: "very hard water & desert slab climate",
    cityQuestionVariants: [
      (p) => `How does extreme hard water affect water heaters and pipes in ${p}?`,
      (_, c) => `Why do ${c} homes see frequent water-heater failures, slab leaks, and PRV issues?`,
      (p) => `What preventive plumbing upgrades save homeowners the most money in ${p}?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `High dissolved mineral content (commonly 12–20+ grains per gallon) across ${p}${countyPart} is tough on every plumbing fixture — calcifying angle-stop valves, cutting tank water heater life to 6–8 years, and triggering scale lockouts in unmaintained tankless units. Pairing a salt-based softener or scale conditioner with annual pressure-regulator (PRV) checks and tank flushing saves ${st} homeowners thousands over a decade.`,
    waterHeaterAngle: (c) => ({
      q: `How much longer does a water heater last in ${c} with a water softener and annual flushing?`,
      a: `In ${c}'s hard mineral water, an unmaintained gas or electric tank often fails in 6 to 8 years as thick calcium sediment overheats the bottom weld. Flushing sediment annually, swapping the anode rod around year 4, or adding a whole-house water softener routinely stretches tank lifespan to 11–14 years and keeps tankless heat exchangers running 15–20 years.`,
    }),
    sewerAngle: (c) => ({
      q: `What causes sewer line blockages and collapsed pipes in desert ${c} neighborhoods?`,
      a: `Even in arid climates, desert trees (mesquite, palo verde, ficus, olive, palm) send ultra-aggressive roots straight into microscopic sewer joint moisture. Older pre-1975 neighborhoods can also have brittle clay, cast-iron, or Orangeburg lines — easily diagnosed with a fiber-optic sewer scope before choosing hydro jetting or trenchless lining.`,
    }),
    leakAngle: (c) => ({
      q: `Why are under-slab copper pinhole leaks so common in ${c} slab homes?`,
      a: `A combination of mineral-heavy water, high municipal supply pressures (often 80–110 PSI when a PRV wears out), and thermal expansion on hot-water copper pipes rubbing against concrete slabs drives pinhole leaks across ${c}. Electronic acoustic detection pinpoints the exact spot so you can compare spot repair vs. an overhead PEX-A reroute.`,
    }),
    drainAngle: (c) => ({
      q: `Why do hard-water soap scum and grease build up faster in ${c} kitchen and shower drains?`,
      a: `Calcium and magnesium in hard ${c} water react chemically with household soaps and cooking oils to form a dense, chalky soap-curd paste that clings tightly to horizontal drain walls. Hydro jetting strips that calcified coating completely back to full pipe diameter much longer than basic snaking.`,
    }),
    emergencyAngle: (c) => ({
      q: `What emergency plumbing failures happen most often in ${c}?`,
      a: `Burst braided supply hoses and weeping water heaters pushed past their limit by hard water and failed pressure regulators, sudden hot-water slab leaks, and surprise desert night freezes splitting exposed outdoor backflow preventers or hose bibs generate the majority of 24/7 calls in ${c}.`,
    }),
    gasAngle: (c) => ({
      q: `What do ${c} homeowners need to know before running gas lines for outdoor kitchens, fire pits, or pool heaters?`,
      a: `High-BTU backyard equipment (pool heaters alone pull 250,000–400,000 BTU/hr) requires engineered underground polyethylene (PE) gas piping buried to code depth with tracer wire, a meter-capacity check with your utility, and a licensed ${c} contractor's permitted pressure test.`,
    }),
  },

  mountain_pacific: {
    zoneLabel: "Western seismic, hillside & tree-root region",
    cityQuestionVariants: [
      (p) => `What local plumbing risks — from hillside water pressure to root-heavy sewers — affect ${p} homes?`,
      (_, c) => `What code upgrades (like seismic strapping and PRVs) do licensed ${c} plumbers check most?`,
      (p) => `How do soil shifting, seasonal weather, and older pipe materials affect plumbing in ${p}?`,
    ],
    cityAnswer: (p, c, st, countyPart) =>
      `Across ${p}${countyPart}, licensed ${st} plumbers routinely address elevation-driven static water pressure spikes (which require healthy pressure-reducing valves below 80 PSI), tree-root intrusion in older clay or concrete side sewers, seismic water-heater strapping compliance, and aging galvanized steel or copper supply lines in pre-1970 homes.`,
    waterHeaterAngle: (c, st) => ({
      q: `What seismic and code safety features must a new water heater in ${c} include?`,
      a: `Under Western ${st} plumbing codes, permitted tank water heater replacements require heavy-gauge dual earthquake seismic straps secured to framing studs, a thermal expansion tank on closed systems, a sediment trap on gas lines, a properly terminated T&P relief pipe, and compliance with regional low-NOx or heat-pump efficiency rules where applicable.`,
    }),
    sewerAngle: (c) => ({
      q: `Why are trenchless CIPP lining and pipe bursting so popular for sewer repairs in ${c}?`,
      a: `Mature landscaping, narrow urban side yards, steep driveways, and heavy shade trees make open-trench excavation disruptive and expensive in ${c}. Trenchless pipe lining (for cracked/root-invaded pipes holding grade) and pipe bursting (for collapsed or offset clay/concrete lines) replace the entire lateral through compact access pits in 1–2 days.`,
    }),
    leakAngle: (c) => ({
      q: `How does high neighborhood water pressure trigger hidden leaks in ${c}?`,
      a: `Hilly terrain and pressurized booster zones across many Western ${c} neighborhoods deliver 90–130 PSI at the street curb. Once a 10-year-old pressure-reducing valve (PRV) wears out, excess pressure causes pinhole copper leaks, noisy banging pipes, and leaking appliance valves — making a 10-second static pressure gauge test an essential part of every leak visit.`,
    }),
    drainAngle: (c) => ({
      q: `When should ${c} homeowners combine drain cleaning with a sewer camera inspection?`,
      a: `If a main drain backs up more than once in 12 months — or if your ${c} home was built before 1980 with mature yard trees — pairing hydro jetting with a quick fiber-optic camera pass confirms whether roots, grease, or a shifted clay/cast-iron joint is causing the repeat clog.`,
    }),
    emergencyAngle: (c) => ({
      q: `What steps should ${c} homeowners take right away during a burst pipe or main-line backup?`,
      a: `Close your main interior shutoff valve (or curbside water shutoff) immediately for clean-water bursts, shut down the water heater to protect the tank/elements, and stop flushing toilets or running washers during a main sewer backup until a licensed 24/7 ${c} plumber clears the line.`,
    }),
    gasAngle: (c) => ({
      q: `Should ${c} homes consider an automatic seismic gas shutoff valve during gas-line work?`,
      a: `In seismic Western zones, many ${c} homeowners add an approved earthquake-actuated automatic gas shutoff valve right at the utility meter during gas repairs or remodels (required at point of sale in several Western municipalities). Ask your licensed gas plumber whether local ordinances apply to your address.`,
    }),
  },
};

/**
 * Generates 5–6 deeply unique, data-grounded, non-templated FAQs for ANY of the 2,168
 * US city pages (/plumbing/[state]/[city]/).
 */
export function buildUniqueCityFaqs(params: {
  city: City;
  listings: BusinessListing[];
  nearby: { city: City; distanceKm: number }[];
}): FaqItem[] {
  const { city, listings, nearby } = params;
  const place = `${city.city}, ${city.stateCode}`;
  const countyPart = city.county ? ` (${city.county} County)` : "";
  const stateGuide = getStatePlumbingGuide(city.stateCode);
  const metro = getMetroLocalProfile(city.stateCode, city.slug);
  const zone = getClimateZone(city);
  const zoneCopy = ZONE_COPY[zone];

  const total = listings.length;
  const withPhone = listings.filter((b) => b.phone).length;
  const withWebsite = listings.filter((b) => b.website).length;
  const emergencyCount = countByRegex(
    listings,
    /\b(24|emergency|all[- ]?hours|same[- ]?day|rapid|express|rescue)\b/i
  );
  const drainCount = countByRegex(listings, /\b(drain|rooter|jet|sewer|clog)\b/i);
  const heaterCount = countByRegex(listings, /\b(water heater|tankless|boiler|heating|hvac)\b/i);
  const topZips = extractTopZips(listings, 3);
  const topNames = listings
    .filter((b) => b.phone)
    .slice(0, 3)
    .map((b) => b.name);

  const phonePct = total ? Math.round((withPhone / total) * 100) : 0;
  const webPct = total ? Math.round((withWebsite / total) * 100) : 0;
  const per100k = city.population > 0 ? ((total / city.population) * 100000).toFixed(1) : null;
  const nearestStr = nearby
    .slice(0, 2)
    .map((n) => `${n.city.city} (${Math.max(1, Math.round(n.distanceKm * 0.621371))} mi)`)
    .join(" and ");

  const faqs: FaqItem[] = [];

  // 1. If Top-65 metro, lead with its 2 hand-authored hyper-local Q&As!
  if (metro) {
    faqs.push(...metro.uniqueFaqs);
  }

  // 2. Local Pricing & Flat-Rate Expectations (varied question AND answer structure by city hash)
  if (stateGuide) {
    const permitDetail = metro
      ? `Permits for water heaters, gas lines, and sewer repairs are filed through ${metro.permitOffice}.`
      : stateGuide.permitNote;
    const costOptions: FaqItem[] = [
      {
        q: `What do licensed plumbing companies charge per hour in ${place}?`,
        a: `Residential plumbers in ${place} generally average ${stateGuide.hourlyRange} on regular weekday calls, though many established local companies now quote upfront flat-rate menu prices ($125–$350 for drain clearing, $175–$450 for valve/toilet rebuilds, and $150–$550+ for 24/7 emergency visits). ${permitDetail}`,
      },
      {
        q: `How much should homeowners budget for a standard plumber visit in ${place}?`,
        a: `Across ${city.state}, licensed residential labor typically falls between ${stateGuide.hourlyRange}. For routine ${city.city} service calls, expect a $49–$99 diagnostic fee (commonly waived when you approve the repair) plus flat-rate task pricing, with weekend or midnight emergency dispatch adding 35%–60%. ${permitDetail}`,
      },
      {
        q: `Are ${place} plumbers billing hourly or flat-rate in 2026?`,
        a: `Most full-service residential plumbing companies serving ${place} present upfront flat-rate options built around local ${city.state} labor benchmarks (${stateGuide.hourlyRange}). Flat-rate quotes let you approve the exact total before work starts — whether it's a $200 drain snake or a permitted water heater swap. ${permitDetail}`,
      },
      {
        q: `What is the typical cost of emergency vs. scheduled plumbing repairs in ${place}?`,
        a: `Scheduled weekday work in ${place} tracks ${city.state}'s typical ${stateGuide.hourlyRange} labor range, whereas urgent after-hours or holiday dispatches usually add a $75–$175 call-out surcharge. If closing a local sink or toilet shutoff stops a leak completely, waiting until morning often saves noticeably. ${permitDetail}`,
      },
    ];
    faqs.push(pick(costOptions, hashStr(`cost:${city.stateCode}:${city.slug}`)));
  }

  // 3. Regional Climate / Water / Housing Hazard FAQ (for non-metro cities so they still get deep local technical substance)
  if (!metro) {
    const hazardQ = pick(
      zoneCopy.cityQuestionVariants,
      hashStr(`haz:${city.stateCode}:${city.slug}`)
    )(place, place, countyPart);
    faqs.push({
      q: hazardQ,
      a: zoneCopy.cityAnswer(place, city.city, city.state, countyPart),
    });
  }

  // 4. Local Market Snapshot / ZIP Coverage / Named Examples (tailored to Small Town vs Mid City vs Major Metro!)
  if (total < 15) {
    const smallOptions: FaqItem[] = [
      {
        q: `Are there strictly local plumbing companies based in ${place}, or do nearby towns dispatch here?`,
        a: `We currently verify ${total} strictly local plumbing ${total === 1 ? "company" : "companies"} physically located inside ${place}${
          topZips.length > 0 ? ` (centered in ZIP ${joinNatural(topZips)})` : ""
        }${
          topNames.length >= 2 ? `, including local businesses such as ${joinNatural(topNames.slice(0, 2))}` : ""
        }. ${phonePct}% list direct phone numbers. During peak freeze or storm surges, neighboring crews from ${
          nearestStr || `surrounding ${city.county || city.state} towns`
        } also dispatch into ${city.city}.`,
      },
      {
        q: `How can residents in ${place} vet local plumbers without calling national call centers?`,
        a: `Every one of the ${total} companies listed above operates from a verified street address inside ${place}${
          topNames.length >= 2 ? ` — such as ${joinNatural(topNames.slice(0, 2))}` : ""
        } — with ${phonePct}% publishing direct local phone numbers. If you need extra quote options for a major water-heater or sewer project, nearby shops in ${
          nearestStr || `${city.county || city.state}`
        } provide close regional competition.`,
      },
    ];
    faqs.push(pick(smallOptions, hashStr(`mkt:${city.stateCode}:${city.slug}`)));
  } else {
    const specParts: string[] = [];
    if (emergencyCount > 0) specParts.push(`${emergencyCount} highlighting 24/7 or emergency dispatch`);
    if (drainCount > 0) specParts.push(`${drainCount} focused on drains/sewers`);
    if (heaterCount > 0) specParts.push(`${heaterCount} handling water heaters/heating`);

    const metroOptions: FaqItem[] = [
      {
        q: `Which ${place} ZIP codes have the highest concentration of local plumbing companies?`,
        a: `Our directory verifies ${fmt(total)} strictly local plumbing companies physically based in ${place}${
          topZips.length > 0 ? `, led by business clusters in ZIP codes ${joinNatural(topZips)}` : ""
        }${
          per100k ? ` (${per100k} companies per 100,000 residents)` : ""
        }. ${phonePct}% publish direct phone lines and ${webPct}% maintain official websites — use the interactive Map view above to spot shops nearest your street.`,
      },
      {
        q: `How many verified local plumbing companies operate inside ${place}, and how can I narrow them down?`,
        a: `We track ${fmt(total)} strictly local plumbing companies inside ${place} with zero out-of-city filler${
          specParts.length > 0 ? `, including ${joinNatural(specParts)}` : ""
        }. Use the filter chips above (24/7, Drain, Water Heater, Sewer, Leak) and click Compare on up to 3 shops${
          topNames.length >= 2 ? ` — such as ${joinNatural(topNames.slice(0, 2))}` : ""
        } — to review contact details side by side.`,
      },
      {
        q: `What plumbing specialties are easiest to find among ${place}'s ${fmt(total)} local pros?`,
        a: `Across ${place}'s ${fmt(total)} verified local companies${
          topZips.length > 0 ? ` (spanning ZIPs ${joinNatural(topZips)} and more)` : ""
        }, ${phonePct}% offer direct telephone dispatch and ${webPct}% publish websites${
          specParts.length > 0 ? `, with ${joinNatural(specParts)}` : ""
        }. Every listing is filtered to remove supply warehouses, schools, and duplicate phone records.`,
      },
    ];
    faqs.push(pick(metroOptions, hashStr(`mkt:${city.stateCode}:${city.slug}`)));
  }

  // 5. Licensing & Verification FAQ (only if metro didn't already cover licensing specifically, OR tailored to state board)
  if (stateGuide && (!metro || !metro.uniqueFaqs.some((f) => /licens|DOB|ROC|L&I|TSBPE|LMP|DCP|DPOR|CSLB|CCB|PGFB|CIB|DSPS|DLT|CID|LARA|DBPR/i.test(f.q)))) {
    const licOptions: FaqItem[] = [
      {
        q: `How can I check if a ${place} plumber holds an active ${city.state} license before hiring?`,
        a: `${stateGuide.licenseRule} Before approving a job in ${city.city}, ask for the contractor's license number, confirm active status directly through the ${stateGuide.boardName}, and verify general liability coverage and ${
          metro ? metro.permitOffice : "municipal"
        } permit handling.`,
      },
      {
        q: `What credentials and permits should homeowners require from a plumbing company in ${place}?`,
        a: `Always verify two essentials in ${place}: active plumbing credentials registered with the ${stateGuide.boardName}, plus written confirmation that the contractor will pull required ${
          metro ? metro.permitOffice : "local"
        } permits for water heaters, gas piping, or sewer work. ${stateGuide.licenseRule}`,
      },
      {
        q: `Do water heater swaps and sewer repairs in ${place} require a licensed ${city.state} plumber?`,
        a: `Yes. ${stateGuide.licenseRule} ${stateGuide.permitNote} Checking the company's license number on the ${stateGuide.boardName} portal takes under a minute and protects both warranty coverage and homeowners insurance claims.`,
      },
    ];
    faqs.push(pick(licOptions, hashStr(`lic:${city.stateCode}:${city.slug}`)));
  }

  // 6. Emergency / Water Utility / Comparison Angle (gives every page 5–6 rich, non-repetitive FAQs!)
  if (faqs.length < 5) {
    if (metro) {
      faqs.push({
        q: `How does ${place}'s local water quality affect household pipes and water heaters?`,
        a: `${city.city} is served primarily by ${metro.waterUtility}, which delivers ${metro.waterHardnessNote}. Combined with local ${metro.housingAndSoilNote}, annual water-heater maintenance and periodic pressure checks (keeping indoor pressure at 50–65 PSI) prevent most avoidable plumbing emergencies.`,
      });
    } else {
      const emerOptions: FaqItem[] = [
        {
          q: `Can I get a 24/7 emergency plumber dispatched quickly in ${place}?`,
          a:
            emergencyCount > 0
              ? `${emergencyCount} listed ${city.city} companies explicitly indicate 24/7 or emergency response, and you can also call our 24/7 dispatch line above to reach an available local technician right away. For non-emergency upgrades, use our Compare button to gather written quotes from 2–3 ${city.city} pros.`
              : `For active leaks, burst pipes, or sewer backups in ${place}, call our 24/7 dispatch line at the top of this page to reach an available licensed plumber serving ${city.county ? `${city.county} County` : place}. For planned upgrades, use the Compare tool above to evaluate local companies side by side.`,
        },
        {
          q: `How many quotes should I compare before hiring a plumbing company in ${place}?`,
          a: `For urgent emergencies (burst pipes, active sewage backups, or leaking tanks), call a local 24/7 pro immediately${
            emergencyCount > 0 ? ` — ${emergencyCount} ${city.city} companies highlight 24/7 availability` : ""
          }. For planned jobs over $500 (water heater installs, repipes, or trenchless sewer work), comparing 2 to 3 written flat-rate quotes from verified ${place} companies ensures fair pricing and clear permit scope.`,
        },
      ];
      faqs.push(pick(emerOptions, hashStr(`emer:${city.stateCode}:${city.slug}`)));
    }
  }

  return cleanFaqs(faqs.slice(0, 6));
}

/**
 * Generates 5 deeply technical, vertical-specific, locally tailored FAQs for ALL 1,800
 * City x Service money pages (/plumbing/[state]/[city]/[service]/).
 */
export function buildUniqueCityServiceFaqs(params: {
  city: City;
  service: CityMoneyService;
  listings: BusinessListing[];
  totalCityBusinesses: number;
  specialistCount: number;
}): FaqItem[] {
  const { city, service, listings, totalCityBusinesses, specialistCount } = params;
  const place = `${city.city}, ${city.stateCode}`;
  const seed = hashStr(`svc:${city.stateCode}:${city.slug}:${service.slug}`);
  const stateGuide = getStatePlumbingGuide(city.stateCode);
  const metro = getMetroLocalProfile(city.stateCode, city.slug);
  const zone = getClimateZone(city);
  const zoneCopy = ZONE_COPY[zone];

  const topZips = extractTopZips(listings, 3);
  const topSpecialists = listings
    .filter((b) => b.phone)
    .slice(0, 3)
    .map((b) => b.name);
  const hourly = stateGuide?.hourlyRange ?? "$85 – $155/hr";
  const permitAuthority = metro?.permitOffice ?? `local ${city.city} building/inspection office`;
  const boardName = stateGuide?.boardName ?? `${city.state} licensing authority`;

  const faqs: FaqItem[] = [];

  // Q1: Vertical-specific local cost breakdown (tailored to EACH of the 6 verticals!)
  const costCopyByService: Record<string, FaqItem> = {
    "emergency-plumber": {
      q: pick(
        [
          `How much does a 24/7 emergency plumber cost in ${place}?`,
          `What are typical after-hours emergency plumbing call-out rates in ${city.city}?`,
        ],
        seed
      ),
      a: `Emergency plumbing repairs in ${place} typically run ${service.costRange} for standard urgent fixes (burst-pipe patches, emergency main shutoffs, overflowing toilets, or main drain clearing), based on ${city.state} weekday labor averages of ${hourly} plus a typical $75–$175 after-hours/weekend dispatch premium. Confirm upfront flat-rate pricing before work starts.`,
    },
    "drain-cleaning": {
      q: pick(
        [
          `What does professional drain cleaning or hydro jetting cost in ${place}?`,
          `How much do ${city.city} plumbers charge to snake a clogged kitchen, tub, or main drain?`,
        ],
        seed
      ),
      a: `Standard fixture drain snaking (kitchen sink, shower, or bathroom line) in ${city.city} generally costs $125–$275, while main sewer line cabling runs $225–$400 and full 3,500+ PSI hydro jetting for heavy grease or roots averages $350–$650+. ${city.state} base labor runs ${hourly}; ask whether a clear-out includes a 30- to 90-day clog guarantee.`,
    },
    "water-heater-repair": {
      q: pick(
        [
          `How much does water heater repair vs. full replacement cost in ${place}?`,
          `What do licensed ${city.city} plumbers charge to repair or replace a water heater?`,
        ],
        seed
      ),
      a: `Common water heater repairs in ${place} (thermostat, heating element, thermocouple, gas control valve, or T&P relief valve) typically cost $180–$550, while full installed replacement of a 40- or 50-gallon gas/electric tank averages $1,400–$2,800 (and condensing tankless conversions $2,600–$5,200+). Permitted swaps through ${permitAuthority} also include code pan/vent/expansion checks.`,
    },
    "sewer-line-repair": {
      q: pick(
        [
          `How much does sewer camera inspection, root clearing, or trenchless sewer repair cost in ${place}?`,
          `What should ${city.city} homeowners budget for main sewer line repair or replacement?`,
        ],
        seed
      ),
      a: `In ${place}, an HD sewer camera video inspection typically runs $150–$400 (often credited toward repair), mechanical root cutting or hydro jetting runs $250–$650, spot trench repairs run $1,800–$4,500, and full trenchless CIPP lining or pipe bursting runs $4,000–$12,000+ depending on length and depth. Always compare quotes using a copy of your recorded sewer video.`,
    },
    "leak-detection": {
      q: pick(
        [
          `How much does non-invasive slab or hidden water leak detection cost in ${place}?`,
          `What do ${city.city} leak detection specialists charge to pinpoint a hidden pipe leak?`,
        ],
        seed
      ),
      a: `Electronic acoustic and infrared thermal leak detection in ${place} typically costs $200–$550 to pinpoint an underground yard, wall, or concrete slab leak without unnecessary demolition. Follow-up pipe repair ranges from $300–$950 for accessible drywall copper/PEX fixes up to $1,500–$4,500 for slab access or overhead PEX rerouting.`,
    },
    "gas-line-repair": {
      q: pick(
        [
          `How much does gas leak repair or new gas line installation cost in ${place}?`,
          `What do certified ${city.city} gas plumbers charge for pressure tests and new appliance lines?`,
        ],
        seed
      ),
      a: `Gas leak pinpointing and localized fitting repair in ${place} typically runs $250–$650, while new branch runs for a gas stove, dryer, outdoor grill, or standby generator average $450–$1,800+ depending on run length, BTU load, and whether trenching is needed. Permits and witnessed pressure-test inspections with ${permitAuthority} are mandatory.`,
    },
  };
  faqs.push(costCopyByService[service.slug]);

  // Q2: Deep regional/metro technical FAQ tailored to THIS exact vertical AND city climate/water/soil!
  if (service.slug === "water-heater-repair") {
    if (metro) {
      faqs.push({
        q: `How does ${city.city}'s tap water (${metro.waterUtility.split("(")[0].trim()}) affect water heater lifespan?`,
        a: `${city.city}'s water system supplies ${metro.waterHardnessNote}. Combined with ${metro.housingAndSoilNote}, flushing storage tanks yearly (or descaling tankless heat exchangers every 6–12 months) and verifying your anode rod and expansion tank keeps water heaters running years longer in ${city.city}.`,
      });
    } else {
      faqs.push(zoneCopy.waterHeaterAngle(city.city, city.state));
    }
  } else if (service.slug === "sewer-line-repair") {
    if (metro) {
      faqs.push({
        q: `What sewer line defects show up most often in ${city.city} camera inspections?`,
        a: `Across ${city.city}, local sewer technicians most frequently uncover ${metro.sewerNote}. Getting a recorded video copy with 512 Hz depth/location flags before approving digging lets you compare hydro jetting, structural CIPP epoxy lining, and pipe bursting objectively.`,
      });
    } else {
      faqs.push(zoneCopy.sewerAngle(city.city, city.state));
    }
  } else if (service.slug === "leak-detection") {
    if (metro) {
      faqs.push({
        q: `Why do hidden pipe and slab leaks occur in ${city.city} homes, and how are they found non-invasively?`,
        a: `In ${city.city}, leaks are frequently tied to ${metro.housingAndSoilNote} alongside ${metro.waterHardnessNote}. Rather than breaking tile or cutting random drywall, ${city.city} leak specialists use acoustic microphones, thermal imaging, and pressurized line isolation to locate the failure within inches — and provide paid repair documentation you can submit to ${metro.waterUtility.split("(")[0].trim()} for a water-bill leak credit.`,
      });
    } else {
      faqs.push(zoneCopy.leakAngle(city.city, city.state));
    }
  } else if (service.slug === "drain-cleaning") {
    faqs.push(zoneCopy.drainAngle(city.city, city.state));
  } else if (service.slug === "emergency-plumber") {
    faqs.push(zoneCopy.emergencyAngle(city.city, city.state));
  } else if (service.slug === "gas-line-repair") {
    faqs.push(zoneCopy.gasAngle(city.city, city.state));
  }

  // Q3: Vertical-specific technical decision FAQ (unique per service, varied across cities!)
  const techAnglesByService: Record<string, FaqItem[]> = {
    "emergency-plumber": [
      {
        q: `How do I know whether a ${city.city} plumbing problem needs midnight emergency dispatch vs. next-morning service?`,
        a: `Call 24/7 emergency dispatch immediately for active burst pipes, sewage backing up into tubs or floor drains, leaking water heater tanks, gas odors (evacuate & call utility first), or complete loss of water. If the leak stops completely after closing a local sink or toilet shutoff valve and you have another working bathroom, scheduling a standard morning visit in ${city.city} usually saves $100–$200+ in after-hours fees.`,
      },
      {
        q: `What three things should I tell the ${city.city} emergency dispatcher so the plumber brings the right gear?`,
        a: `Share: (1) whether you were able to close the main or fixture shutoff valve, (2) the exact symptom and pipe/equipment location (e.g., basement main backup, attic tank leak, or burst exterior hose bib), and (3) your home's approximate age or water-heater fuel type. That helps the ${city.city} truck arrive stocked with the right valves, cables, or replacement parts on trip one.`,
      },
    ],
    "drain-cleaning": [
      {
        q: `Should I pour liquid chemical drain opener down a backed-up ${city.city} sink before calling a plumber?`,
        a: `No. Caustic sodium hydroxide or sulfuric acid gel cleaners rarely dissolve solid grease or root plugs; instead, they sit trapped in standing water as a splash-burn hazard for your plumber and corrode older brass traps and cast-iron pipes. Let a ${city.city} drain technician clear the line mechanically or with warm hydro jetting.`,
      },
      {
        q: `Why does a ${city.city} kitchen sink back up right when the dishwasher runs — or a tub gurgle when the toilet flushes?`,
        a: `A sink backing up during dishwasher drainage points to a grease bottleneck downstream in the 1-1/2" or 2" kitchen branch line. A tub or floor drain gurgling when you flush signals a partial blockage in the shared branch or main sewer lateral — catching it now with a ${city.city} drain pro prevents a full sewage overflow.`,
      },
    ],
    "water-heater-repair": [
      {
        q: `When is it smarter to repair a ${city.city} water heater vs. replace the entire unit?`,
        a: `If your tank is under 8 years old and not leaking from the bottom shell, replacing wear items like a heating element, thermostat, gas control valve, or igniter ($180–$500) is usually cost-effective. If the tank is 10+ years old, leaking rusty water from the base seam, or needs a major out-of-warranty heat exchanger, investing in a new permitted unit avoids pouring repair money into a failing tank.`,
      },
      {
        q: `Can a ${city.city} plumber replace a failed water heater the exact same day?`,
        a: `Yes — most residential ${city.city} plumbing shops stock standard 40- and 50-gallon gas and electric storage water heaters (and popular tankless models) locally and complete same-day swap-outs in 2 to 4 hours, including draining, haul-away, new flex connectors, pan, and permit filing.`,
      },
    ],
    "sewer-line-repair": [
      {
        q: `Who pays for a broken sewer line between my ${city.city} house and the street main?`,
        a: `In most ${city.state} municipalities, the property owner is responsible for the entire private sewer lateral from the house foundation out to the municipal sewer main connection in the street (even beneath the sidewalk or curb strip). Before authorizing street excavation in ${city.city}, confirm municipal utility markings (811) and right-of-way permit rules.`,
      },
      {
        q: `When does trenchless CIPP lining work on a ${city.city} sewer vs. needing pipe bursting or excavation?`,
        a: `CIPP epoxy lining requires the host clay or cast-iron pipe to retain its basic round tunnel and downhill slope — ideal for root-infiltrated joints, hairline cracks, and bottom channeling. If your camera video shows a fully collapsed pipe section or a deep water-holding 'belly,' pipe bursting or targeted excavation is needed to restore proper fall.`,
      },
    ],
    "leak-detection": [
      {
        q: `How can I confirm in 5 minutes whether my ${city.city} home has an active hidden leak right now?`,
        a: `Shut off every indoor faucet, dishwasher, washer, ice maker, and yard sprinkler, then watch the small leak-indicator triangle on your street water meter for 5 minutes. If it moves at all, water is escaping. Next, close your home's interior main shutoff valve: if the street meter stops, the leak is inside your home or slab; if it keeps spinning, it's in the underground yard supply line.`,
      },
      {
        q: `Will homeowners insurance cover a slab or hidden wall leak repair in ${city.city}?`,
        a: `Most standard policies exclude replacing the corroded pipe itself, but frequently cover sudden resulting water damage (flooring, drywall, cabinets) and the 'tear-out and access' cost required to reach a concealed leak. Ask your ${city.city} leak specialist for an itemized diagnostic report and photos to support any insurance or utility-bill credit claim.`,
      },
    ],
    "gas-line-repair": [
      {
        q: `What is the exact safety order if I smell natural gas inside my ${city.city} home?`,
        a: `Leave the building immediately without flipping light switches, unplugging appliances, or starting a car in the garage. From safely outside, call 911 and your ${city.city} gas utility's emergency leak line first so they can shut off the meter for free. Once secured, call a licensed ${city.state} gas plumber to repair the leak, pull the permit, and pass pressure testing.`,
      },
      {
        q: `Can any handyman run a gas line for a stove, outdoor grill, or generator in ${city.city}?`,
        a: `Never. Fuel-gas piping carries explosion and carbon-monoxide risks and legally requires a licensed plumbing/gas contractor verified through the ${boardName}, proper BTU load calculations, code-approved black iron or electrically bonded CSST, sediment traps, and a witnessed pressure test through ${permitAuthority}.`,
      },
    ],
  };
  faqs.push(pick(techAnglesByService[service.slug], seed + 1));

  // Q4: State/Local Licensing & Permitting specifically for this vertical in this city
  if (stateGuide) {
    faqs.push({
      q: `What licensing and permit rules apply to ${service.name.toLowerCase()} work in ${place}?`,
      a: `${stateGuide.licenseRule} Before approving ${service.serviceLabel.toLowerCase()} in ${city.city}, verify active contractor credentials through the ${stateGuide.boardName} and confirm whether your scope requires a municipal permit through ${permitAuthority}.`,
    });
  }

  // Q5: Local Specialist Roster & Real City Telemetry (zero fake numbers, real local ZIPs & specialists)
  faqs.push({
    q: `How are local ${service.pluralName.toLowerCase()} ranked on this ${place} page?`,
    a: `Every company listed above has a verified physical address inside ${place} (drawn from our ${fmt(totalCityBusinesses)}-company ${city.city} database${
      topZips.length > 0 ? `, spanning key ZIP codes like ${joinNatural(topZips)}` : ""
    }). ${
      specialistCount > 0
        ? `${specialistCount} local ${city.city} businesses explicitly highlight ${service.name.toLowerCase()} specialties in their business profile and receive a relevance boost to the top${
            topSpecialists.length >= 2 ? ` — alongside top-ranked local options such as ${joinNatural(topSpecialists.slice(0, 2))}` : ""
          }.`
        : `Because general full-service licensed plumbers in ${city.city} handle ${service.serviceLabel.toLowerCase()}, companies are ranked by public data confidence and direct contact completeness${
            topSpecialists.length >= 2 ? ` (led by local companies including ${joinNatural(topSpecialists.slice(0, 2))})` : ""
          }.`
    }`,
  });

  return cleanFaqs(faqs);
}
