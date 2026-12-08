export interface FaqItem {
  q: string;
  a: string;
}

/**
 * 125 completely unique, hand-authored technical FAQs (5 per guide) for all 25
 * plumbing symptom & repair pillar pages (/plumbing/services/[slug]/).
 * Zero shared templates across guides.
 */
export const SYMPTOM_GUIDE_FAQS: Record<string, FaqItem[]> = {
  "tankless-water-heater-installation-and-replacement": [
    {
      q: "Why does converting from a 50-gallon tank to gas tankless often require upgrading the gas line?",
      a: "A standard 40- or 50-gallon atmospheric tank burner draws roughly 36,000 to 40,000 BTU/hr, which runs easily on a 1/2-inch gas branch. A whole-house gas tankless water heater fires at 150,000 to 199,000 BTU/hr at peak flow. Without upsizing the supply pipe to 3/4-inch (or confirming adequate meter pressure), the burner starves for fuel, locks out with ignition error codes, or starves your furnace when both run simultaneously.",
    },
    {
      q: "What is the real difference between condensing and non-condensing tankless water heaters?",
      a: "Non-condensing tankless units exhaust hotter flue gases and require expensive Category III stainless-steel venting (often adding $600–$1,200 in vent parts alone). Condensing models use a secondary heat exchanger to capture extra heat, boosting thermal efficiency to 0.93–0.96 UEF and allowing Schedule 40 PVC or polypropylene venting — though they require a nearby condensate drain and neutralizer kit.",
    },
    {
      q: "Can my home switch to an electric whole-house tankless unit without upgrading the electrical panel?",
      a: "Usually no. A 27 kW to 36 kW whole-house electric tankless heater draws 112 to 150 amps on its own and requires three or four dedicated 40-amp double-pole breakers. Homes with a 100-amp or 150-amp main service panel almost always require a costly 200-amp to 300-amp electrical service upgrade before an electric tankless unit can run two showers at once.",
    },
    {
      q: "How does winter groundwater temperature affect the GPM size I need to buy?",
      a: "Tankless units are rated by temperature rise (desired 120°F minus incoming cold-water temperature). In southern states with 68°F groundwater, a 199,000 BTU unit can deliver 8–9 GPM (3–4 simultaneous fixtures). In northern states where winter tap water drops to 40°F, that exact same unit must achieve an 80°F rise and outputs closer to 4.5–5.2 GPM — enough for two showers, not three.",
    },
    {
      q: "Do I need a permit and inspection when replacing a tank water heater with a tankless model?",
      a: "Yes in virtually every US municipality. Because the upgrade alters flue venting, gas piping or high-amperage wiring, and adds a condensate line, local building departments require a plumbing (and sometimes electrical) permit. Skipping the permit can void the manufacturer's 12-to-15-year heat-exchanger warranty and surface as a defect during a future home sale.",
    },
  ],

  "tankless-water-heater-service-symptoms": [
    {
      q: "Why does my tankless water heater turn ice-cold in the middle of a shower?",
      a: "Two distinct problems cause mid-shower cold drops. First is the 'cold water sandwich' — a brief slug of unheated water trapped in the pipe between consecutive draws, which a small buffer tank or recirculation loop solves. Second, if the water stays cold, a flow sensor fouled by scale or a low-flow showerhead dropping below the unit's 0.4–0.5 GPM minimum activation threshold is telling the burner to shut off.",
    },
    {
      q: "What do the most common tankless error codes (like 11, 12, or E003) actually indicate?",
      a: "On brands like Rinnai, Navien, and Noritz, ignition and flame-loss codes (such as 11, 12, or 003) typically point to a coated flame rectification rod, a failing igniter, blocked concentric exhaust/intake vents, or low dynamic gas pressure under load. Scale-overheat codes (like LC or 00) warn that calcium buildup inside the heat exchanger is restricting heat transfer and needs immediate descaling.",
    },
    {
      q: "Why does my tankless unit ignite for 5–10 seconds and then immediately shut back down?",
      a: "Short-cycling right after ignition usually happens when the flame rod cannot detect a stable flame signal due to carbon/oxide buildup, when a condensate trap is clogged and backing water into the burner chamber, or when exhaust flue gases are recirculating back into the intake pipe because of a cracked vent seal.",
    },
    {
      q: "Is it safe to reset a tankless water heater error code by unplugging it?",
      a: "Unplugging the unit for 60 seconds clears a one-off power surge or brief gas-supply hiccup, and it is safe to try once after writing down the code. If the exact same code returns within hours or days, do not keep resetting it — repeated lockouts protect the heat exchanger from overheating, cracked manifolds, or carbon monoxide vent leaks.",
    },
    {
      q: "Are tankless repairs worth doing on a unit that is 10 to 12 years old?",
      a: "If the stainless-steel or copper heat exchanger is intact and not leaking, replacing wear items like a flow turbine, thermistor, igniter, or three-way valve ($200–$600) is usually worthwhile because well-maintained tankless systems routinely run 15 to 20 years. If the heat exchanger itself is pinhole-leaking out of warranty, full unit replacement is normally the better investment.",
    },
  ],

  "tankless-descaling-and-maintenance": [
    {
      q: "How often should a tankless water heater be flushed if I have hard water?",
      a: "In moderate water (3–7 grains per gallon), flushing once every 12 months keeps the heat exchanger clean. In hard-water regions above 10 gpg — such as Phoenix, Las Vegas, San Antonio, or much of the Midwest — manufacturers recommend descaling every 6 to 9 months unless you run a whole-house salt-based water softener or template-assisted crystallization (TAC) conditioner.",
    },
    {
      q: "Will skipping annual descaling void my tankless water heater's heat-exchanger warranty?",
      a: "Yes. Major manufacturers including Rinnai, Navien, Noritz, and Rheem explicitly exclude scale-related heat-exchanger failure from warranty coverage. If a technician cuts open a failed exchanger and finds heavy calcium carbonate crust inside the narrow copper or stainless passages, the warranty claim is almost always denied.",
    },
    {
      q: "What happens if my tankless water heater was installed without isolation service valves?",
      a: "Without a 3/4-inch brass isolation/flush valve kit installed beneath the unit, a plumber cannot isolate the heat exchanger to circulate descaling solution with a submersible pump. Having a licensed plumber retrofit a service valve kit typically adds $175–$325 once, and then makes every future annual flush fast and affordable.",
    },
    {
      q: "Is plain white vinegar enough to descale a tankless unit, or do pros use stronger descalers?",
      a: "Standard 5% food-grade vinegar dissolves light mineral scale when circulated for 45–60 minutes, though heavily scaled heat exchangers in hard-water areas often require biodegradable sulfamic- or citric-acid commercial descalers (like Haymaker or Flow-Aide) that dissolve tough calcium deposits without etching rubber O-rings or stainless solder joints.",
    },
    {
      q: "What else should a thorough annual tankless maintenance visit check besides flushing?",
      a: "A complete service includes pulling and rinsing the cold-water inlet filter screen, vacuuming the combustion air intake screen, checking the condensate trap and neutralizer media (on condensing units), inspecting vent pipe joints for leaks, checking static vs. dynamic gas pressure, and verifying the scale-filter cartridge if equipped.",
    },
  ],

  "water-heater-leak-assessment": [
    {
      q: "How can I tell if my water heater leak is repairable or means the tank is dead?",
      a: "Trace the water from top to bottom with a dry paper towel. Moisture coming from the top cold/hot nipples, brass drain valve, or side Temperature & Pressure (T&P) relief pipe can usually be fixed with a $150–$350 part replacement. If water is seeping from the bottom jacket seam or burner compartment of a tank 8+ years old, the internal glass-lined steel cylinder has rusted through and cannot be patched.",
    },
    {
      q: "Why is my water heater's side T&P relief valve dripping water onto the floor?",
      a: "The T&P valve is a critical safety device designed to open if tank pressure exceeds 150 PSI or temperature exceeds 210°F. Dripping usually means either the valve seat has corroded, your home's pressure-reducing valve (PRV) has failed, or the thermal expansion tank has become waterlogged and can no longer absorb heated-water expansion. Never cap or plug a leaking T&P pipe.",
    },
    {
      q: "What should I shut off first when I find a puddle around my hot water tank?",
      a: "First, turn off the cold-water shutoff valve on the pipe entering the top right of the tank so fresh pressurized water stops feeding the leak. Second, cut the energy source — flip the dedicated double-pole breaker OFF for electric tanks, or rotate the gas control knob to OFF for gas units. If the floor is flooding, leave the electrical panel dry and shut off the whole-house main valve.",
    },
    {
      q: "Does replacing a leaking storage tank require bringing my setup up to current plumbing code?",
      a: "Yes. Most city inspectors require modern code items whenever a new tank is permitted: a thermal expansion tank on closed-loop systems, an aluminum or heavy-duty drain pan routed to a safe discharge point, a dedicated sediment trap on gas lines, earthquake strapping in seismic states like California and Washington, and proper flue draft clearance.",
    },
    {
      q: "How long does it take a plumber to swap out a failed 40- or 50-gallon water heater?",
      a: "Once the leaking tank is drained (20–45 minutes depending on sediment buildup), a straightforward same-location replacement typically takes 2 to 4 hours including new flex connectors, pan, shutoff valve, haul-away of the old unit, and leak/combustion testing. Attic or tight-closet swaps take slightly longer.",
    },
  ],

  "electric-water-heater-heating-failures": [
    {
      q: "Why does my electric water heater give 5 minutes of hot water and then go completely lukewarm?",
      a: "That is the textbook symptom of a burned-out lower heating element (or failed lower thermostat). Electric tanks heat water in two stages: the upper element heats the top third of the tank for quick recovery, then hands off to the lower element to heat the remaining two-thirds. When the lower element fails, you only ever get the top 10–15 gallons of hot water.",
    },
    {
      q: "Why did the red high-limit reset button on my electric water heater pop out?",
      a: "The red ECO (Energy Cut-Off) button trips whenever tank water exceeds roughly 170°F–180°F or a short develops in an element. Common causes include a thermostat welded shut, a grounded heating element leaking current to the tank shell, or loose scorched terminal wires. Pressing reset once can restore heat briefly, but if it trips again you need a plumber to test ohms and replace the failing component.",
    },
    {
      q: "Should I replace both heating elements and both thermostats at the same time?",
      a: "Yes, when the tank is under 8 years old and shows zero rust or leaking. Since the plumber already has to cut power, drain the 40–50 gallons of water, and open both access panels, a full 'tune-up kit' (two 4,500W elements + upper and lower thermostats) costs only ~$60–$90 more in parts and avoids paying a second labor call six months later.",
    },
    {
      q: "Why does my electric water heater keep tripping the 30-amp breaker in the main panel?",
      a: "A tripping double-pole breaker almost always points to a heating element whose internal resistance coil has corroded and shorted directly to the wet tank housing, or melted wire nuts in the top junction box. Do not keep resetting the breaker repeatedly — have a technician perform a continuity-to-ground test with a multimeter.",
    },
    {
      q: "Could a broken dip tube cause lukewarm water even when both elements test fine?",
      a: "Yes. Inside the cold-water inlet sits a long plastic dip tube that directs incoming cold water down to the bottom of the tank. If that tube cracks or breaks off (common on tanks 7–12+ years old), cold incoming water immediately mixes at the top outlet with hot water, cutting usable hot shower time in half.",
    },
  ],

  "hot-water-recirculation-installation": [
    {
      q: "What is the difference between a dedicated return line and an under-sink crossover retrofit?",
      a: "A dedicated return loop uses a third insulated hot-water pipe running from the farthest bathroom back to the water heater, keeping cold lines completely cold and delivering instant hot water cleanly. When walls are finished and adding a new pipe isn't practical, a retrofit pump at the water heater pairs with a thermal bypass valve under the farthest sink — sending cooled hot water back through the cold line until it hits ~95°F.",
    },
    {
      q: "Will a retrofit crossover recirculation valve make my cold-water tap run warm?",
      a: "Briefly, yes — for the first 3 to 5 seconds at the bathroom sink where the bypass valve sits, the cold tap can feel lukewarm before fresh cool water arrives from the main line. That is normal for crossover retrofits; if you want ice-cold drinking water immediately at every faucet, a dedicated return line or a point-of-use under-sink pump with a demand push-button avoids warming the cold line continuously.",
    },
    {
      q: "Can you install a hot water recirculation pump on a tankless water heater?",
      a: "Yes, but you must match the design carefully. Many newer condensing tankless models (such as Navien NPE-A2 or Rinnai RXP) have built-in recirculation pumps and small internal buffer tanks. Running an external continuous-loop pump on a standard tankless unit without a buffer tank or approved timer can cause excessive short-cycling and void the warranty.",
    },
    {
      q: "How much extra energy does a hot water recirculation pump use each month?",
      a: "A small bronze/stainless circulator draws only 25 to 50 watts of electricity (roughly $2–$5/month), though running hot water continuously 24/7 increases standby heat loss through uninsulated pipes. Adding a programmable timer, temperature sensor, or motion/push-button on-demand switch cuts heat loss by 70%+ while still saving thousands of gallons of wasted water per year.",
    },
    {
      q: "Where does the recirculation pump get installed, and does it require an electrical outlet?",
      a: "Most tank-mounted pumps install directly on the hot-water outlet nipple above the water heater and plug into a standard 120V outlet. Under-sink on-demand pumps mount beneath the farthest vanity and need an under-cabinet 120V GFCI receptacle. If no outlet exists nearby, you will need an electrician or battery-free smart switch setup.",
    },
  ],

  "hidden-leaks-and-unexplained-water-bills": [
    {
      q: "How do I use my street water meter to prove whether a leak is inside my house or in the yard?",
      a: "First, turn off every faucet, ice maker, sprinkler, and hose, then look at the small red/blue triangle or sweep hand on your street water meter — if it moves, water is leaking somewhere. Next, shut off the main shutoff valve inside your house (garage, basement, or crawlspace) and re-check the street meter. If the meter stops, the leak is inside your home; if it keeps spinning, the leak is underground between the curb meter and the house.",
    },
    {
      q: "How do leak detection specialists locate a pipe leak without cutting open my walls?",
      a: "Dedicated leak-detection pros combine four non-invasive tools: pressurized air/helium line testing, high-sensitivity acoustic ground microphones that amplify the hiss of pressurized water through drywall or concrete, infrared thermal cameras that reveal cold/warm moisture plumes behind surfaces, and electronic pipe locators that map copper lines accurately to within inches.",
    },
    {
      q: "Can a silent toilet leak really double a monthly water bill?",
      a: "Absolutely — silent toilet flappers are the #1 cause of mystery high water bills. A warped rubber flapper or misadjusted fill valve can leak 150 to 500 gallons per day without making an audible sound on the main floor, easily adding 6,000 to 15,000 gallons (and $75 to $300+) to a single billing cycle. Drop food coloring in every tank and wait 15 minutes without flushing to test.",
    },
    {
      q: "Will my city water utility refund or credit a huge bill caused by a hidden pipe leak?",
      a: "Most US municipal water utilities offer a one-time-per-year 'leak adjustment' credit (often 50% to 100% of the excess water and sewer charges above your historical average), provided you submit a licensed plumber's itemized repair invoice within 30 to 60 days showing the leak was hidden and permanently repaired.",
    },
    {
      q: "Does homeowners insurance cover the cost of finding and repairing a hidden wall leak?",
      a: "Standard HO-3 policies usually do NOT pay to replace the failed pipe itself (considered wear and tear), but they frequently cover sudden resulting water damage (ruined drywall, flooring, cabinets) and the 'tear-out and access' cost required to reach a hidden leak inside a wall or floor — provided the leak was sudden rather than months of visible neglect.",
    },
  ],

  "slab-leak-detection-and-repair": [
    {
      q: "Should I jackhammer the concrete for a slab spot repair or reroute the line overhead in PEX?",
      a: "A single spot repair through the slab is cheaper upfront ($1,200–$2,500) if your home is newer and the leak came from a single kinked pipe or construction defect. However, if your copper lines are 25+ years old, one slab leak is usually followed by a second within 1–3 years. Rerouting the leaking branch overhead through the attic/walls in PEX-A ($1,800–$4,500) bypasses the slab completely, saves tile/hardwood floors, and eliminates future under-slab corrosion on that line.",
    },
    {
      q: "Why do hot-water pipes under a concrete slab fail much faster than cold-water lines?",
      a: "Hot-water copper lines expand and contract microscopically every time you run hot water, rubbing against abrasive gravel, rebar, or rough concrete (mechanical abrasion). Higher water temperature also accelerates internal chemical pitting and mineral turbulence, which is why roughly 75%–80% of residential slab leaks occur on the hot-water side.",
    },
    {
      q: "What is under-slab tunneling, and when does it make sense over breaking the floor?",
      a: "Tunneling involves digging a narrow access trench from outside the perimeter beam straight underneath the concrete slab to the leak location. It avoids jackhammering expensive marble, terrazzo, or custom hardwood floors and keeps dust out of living spaces — though it costs significantly more ($3,500–$8,000+) and is most common for under-slab cast-iron sewer lines rather than small domestic supply pipes.",
    },
    {
      q: "How quickly can an active slab leak cause foundation movement or mold?",
      a: "In expansive clay soils (common across Texas, Oklahoma, Colorado, and Southern California), even a 1-gallon-per-minute under-slab leak puts 1,440 gallons of water per day beneath your foundation — saturating and heaving soil within days to weeks while wicking moisture up into baseboards and drywall.",
    },
    {
      q: "How can I quickly confirm whether my slab leak is on the hot-water line or cold-water line?",
      a: "Shut off every faucet in the home, check that the street water meter is spinning, then close ONLY the cold-water inlet shutoff valve on top of your water heater. If the street water meter stops spinning immediately, the leak is isolated to your hot-water piping; if it keeps spinning, the leak is on the cold supply side.",
    },
  ],

  "copper-pinhole-leaks-and-pipe-deterioration": [
    {
      q: "What actually causes copper pipes to develop tiny pinhole leaks from the inside out?",
      a: "Copper pinholes are driven by internal pitting corrosion — most commonly from acidic or aggressively soft water (pH below 6.8), high chloramine or free-chlorine municipal disinfectants, sand/grit erosion from excessive flow velocity (especially in 1/2-inch hot recirculation loops), or stray electrical grounding current attached to water pipes.",
    },
    {
      q: "At what point should I stop patching copper pinholes and invest in a whole-house PEX repipe?",
      a: "Industry best practice is the 'rule of two or three': a single pinhole near an un-reamed elbow or flux-heavy solder joint can be repaired cleanly. Once you experience two or more separate pinhole leaks on different branches within 12 to 24 months, wall thinning is systemic throughout the house — and a whole-house PEX-A repipe becomes far cheaper than repeated emergency tear-outs and water-damage claims.",
    },
    {
      q: "Can I use a rubber repair clamp or epoxy putty to permanently fix a copper pinhole?",
      a: "No. Rubber-lined pipe clamps and plumber's epoxy are strictly short-term emergency bandages to slow spraying water until a plumber arrives. Because pitting weakens the surrounding copper wall, pressure surges can blow out a clamped pinhole overnight and flood finished ceilings or walls.",
    },
    {
      q: "Does high residential water pressure accelerate copper pipe pinhole leaks?",
      a: "Yes. Plumbing code caps safe residential static water pressure at 80 PSI (with 50–65 PSI ideal). When a home's pressure-reducing valve (PRV) fails and street pressure surges to 90–120 PSI, high-velocity turbulence scours away copper's protective inner oxide layer at every 90-degree elbow, causing rapid erosion-corrosion pinholes.",
    },
    {
      q: "Is Type L copper thicker than Type M copper, and should I repipe with PEX or Type L?",
      a: "Type L copper has a noticeably thicker wall than residential Type M copper and lasts longer, but it is still vulnerable to aggressive local water chemistry and costs 35%–50% more installed than cross-linked polyethylene (PEX-A). In regions notorious for copper pitting (such as parts of Florida, Arizona, Virginia, and Southern California), PEX-A eliminates copper corrosion permanently.",
    },
  ],

  "main-water-service-line-replacement": [
    {
      q: "Who is responsible for a leaking water pipe between the street curb and my house — me or the city?",
      a: "In almost all US cities, the water utility owns the main in the street and the curb stop/meter box, while the homeowner owns and must repair the buried service line from the discharge side of the water meter (or property line) all the way into the home's main shutoff valve.",
    },
    {
      q: "How does trenchless water line pulling work without digging a trench across my entire yard?",
      a: "Instead of trenching a 50-foot ditch across lawns and driveways, the contractor digs two small access pits — one at the meter box and one where the line enters your foundation. A pneumatic piercing mole or directional boring head pulls a new seamless copper, HDPE, or PEX-A service pipe straight underground between the two pits in a single day.",
    },
    {
      q: "Should I replace an old galvanized or lead main water line with 1-inch pipe instead of 3/4-inch?",
      a: "Yes — upgrading to a 1-inch (or 1-1/4-inch on long runs over 100 feet) main service line costs very little extra in material during replacement and dramatically improves multi-fixture water pressure, outdoor irrigation flow, and tankless water heater performance.",
    },
    {
      q: "Are there city grants or free programs if my old main water service line is made of lead?",
      a: "Yes. Dozens of major US cities (including Chicago, Newark, Denver, Pittsburgh, Detroit, Cleveland, and Washington DC) operate federally funded Lead Service Line Replacement (LSLR) programs that replace lead curb-to-home service lines at reduced or zero cost. Check your municipal water utility's lead inventory map before paying out of pocket.",
    },
    {
      q: "How deep must a new main water service line be buried to pass inspection?",
      a: "Plumbing codes require the water service line to sit below the local frost line — which ranges from 12–18 inches in Gulf Coast and Sunbelt states to 48–72+ inches in northern states like Minnesota, Wisconsin, and Maine — plus at least 10 feet of horizontal separation (or approved sleeving) from any sewer lateral.",
    },
  ],

  "sewer-camera-inspections-for-recurring-backups": [
    {
      q: "Can a sewer camera inspection see clearly if my main sewer line is currently full of standing water?",
      a: "Not clearly — wastewater and grease cloud the camera lens underwater. If your sewer is actively backed up, the plumber normally snakes or hydro-jets the line first to restore flow, then pushes the fiber-optic camera through the cleared pipe so you can inspect pipe walls, joints, roots, and sags in crisp HD video.",
    },
    {
      q: "What is a 'sewer belly,' and why can't snaking or hydro jetting fix it?",
      a: "A sewer belly is a low sagged section of buried pipe where soil settlement caused the pipe to lose its downhill slope. Standing sewage pools permanently in the dip, catching toilet paper and grease over and over. Snaking only pokes a temporary hole through soft buildup — fixing a severe belly requires excavating and re-bedding that pipe section to restore proper grade.",
    },
    {
      q: "How accurately can a camera inspection locate a broken sewer pipe beneath my yard or driveway?",
      a: "Professional sewer cameras contain a 512 Hz sonde radio transmitter built right into the camera head. Once the plumber sees a crack, offset joint, or root mass on screen, they walk above ground with a handheld locator wand that pinpoints the exact spot on your lawn and measures depth to within a few inches.",
    },
    {
      q: "Should homebuyers always pay for a sewer scope before closing on a pre-1985 house?",
      a: "Yes — it is one of the highest-ROI inspections in real estate. Standard home inspectors do not scope underground sewer lines. Spending $200–$350 on a sewer camera scope routinely uncovers $8,000–$20,000 defects like deteriorating Orangeburg tar-paper pipe, corroded cast iron, or heavy root-damaged clay tiles that you can negotiate into seller credits before closing.",
    },
    {
      q: "What if my home doesn't have an exterior sewer cleanout for the camera?",
      a: "When no outdoor 4-inch cleanout exists, a plumber can pull a ground-floor toilet or go down a basement floor stack/cleanout to run the camera. If the line needs frequent access or major work, installing a code-compliant two-way exterior cleanout ($800–$1,800) makes every future inspection and hydro-jet service far easier.",
    },
  ],

  "trenchless-sewer-repair-choices": [
    {
      q: "When is CIPP epoxy pipe lining better than pipe bursting (and when does lining NOT work)?",
      a: "Cured-in-place pipe (CIPP) lining inserts a resin-saturated felt tube into the existing pipe and cures it into a seamless structural pipe-within-a-pipe — ideal for cracked clay, root-infiltrated joints, or corroded cast iron that still holds its round shape and slope. CIPP cannot fix a fully collapsed pipe or a deep sewer belly; in those cases, pipe bursting (or spot excavation) is required.",
    },
    {
      q: "How much inner pipe diameter do you lose with CIPP sewer lining?",
      a: "A standard structural epoxy liner is only 3 to 4.5 millimeters thick, reducing a 4-inch pipe's diameter by roughly 5%–7%. Because the cured resin surface is completely smooth and joint-free (far smoother than rough pitted cast iron or offset clay tiles), hydraulic flow capacity actually improves despite the tiny diameter change.",
    },
    {
      q: "How long do trenchless HDPE bursted pipes and CIPP liners actually last?",
      a: "Both seamless fusion-welded HDPE pipe (installed via pipe bursting) and ASTM F1216 structural CIPP epoxy liners have an engineered design life of 50+ years. Because neither has open mortar joints every 2–4 feet like vintage clay tile, tree roots can no longer penetrate the pipe walls.",
    },
    {
      q: "How long is my home's water and sewer out of service during a trenchless sewer replacement?",
      a: "Most residential trenchless sewer jobs (50 to 100 linear feet) are completed in 1 to 2 days, with water and toilet shutoff lasting only 6 to 10 hours while the liner cures or the new HDPE line is pulled and tied into your house and municipal tap.",
    },
    {
      q: "Does trenchless sewer repair still require city permits and post-work camera verification?",
      a: "Yes. Reputable trenchless contractors pull municipal sewer permits, schedule inspections on the tie-in couplings, and hand you a post-rehabilitation HD camera recording proving smooth flow, zero wrinkles in the liner, and clean reinstated branch connections.",
    },
  ],

  "sewer-root-blockages": [
    {
      q: "Why do tree roots keep growing back into my sewer line every 6 to 12 months?",
      a: "Roots follow warm, nutrient-rich water vapor escaping through hairline cracks or unsealed mortar joints in vintage clay and cast-iron sewer pipes. Mechanical drain cabling cuts a channel through the root ball, which actually acts like pruning a bush — stimulating thicker, denser root regrowth through that exact same joint within months unless the pipe is lined or replaced.",
    },
    {
      q: "Is hydro jetting or mechanical root cutting better for heavy sewer roots?",
      a: "For thick, woody root masses, plumbers often run a heavy-duty sectional cable with a full-diameter 3- or 4-inch U-blade cutter first to break the blockage, followed by a 3,500–4,000 PSI hydro jetter with a rotary root-cutting nozzle to scrub the entire inner wall clean back to original pipe diameter.",
    },
    {
      q: "Do store-bought copper sulfate crystals or foaming root killers actually work?",
      a: "Copper sulfate crystals sink straight to the bottom of the pipe and mostly wash past roots hanging from the top of the joint — plus they are banned in several states for damaging municipal wastewater biology. Professional-grade foaming herbicide (dichlobenil/metam sodium foam) fills the full pipe diameter and slows fine regrowth temporarily after mechanical clearing, though it never seals the physical crack.",
    },
    {
      q: "If a city-owned street tree's roots broke my sewer lateral, will the city pay for the repair?",
      a: "Rarely, though policies vary by city. Most US municipalities make the homeowner responsible for the entire lateral up to the main sewer saddle in the street, even when a street-side tree caused the intrusion. A few cities maintain the segment from the curb/property line to the main; always ask your public works department before digging in the street right-of-way.",
    },
    {
      q: "Can cutting tree roots out of my sewer line kill my mature shade tree?",
      a: "Removing the small feeder roots that grew inside the sewer pipe rarely harms a healthy mature tree, because those are only a tiny fraction of its overall root zone. Deep open-trench excavation right beside the trunk can damage structural anchor roots, which is another major reason homeowners choose trenchless pipe lining around prized trees.",
    },
  ],

  "kitchen-drain-grease-blockages": [
    {
      q: "Why does my kitchen sink fill with dirty water right when the dishwasher enters its drain cycle?",
      a: "Your dishwasher pumps 4–6 gallons of water under pressure into the garbage disposal or kitchen tailpiece. When grease and soap scum have narrowed the 1-1/2-inch or 2-inch horizontal kitchen branch line downstream, normal faucet trickle may pass slowly, but a high-volume dishwasher discharge instantly overwhelms the bottleneck and backs up into the sink basins.",
    },
    {
      q: "Does pouring boiling water and dish soap down a grease-clogged sink really clear it?",
      a: "Boiling water only melts surface grease right near the P-trap, pushing softened fat 5 to 15 feet farther down the cold cast-iron or PVC branch line where it re-solidifies into an even harder, deeper plug. Even worse, boiling water can soften rubber slip-joint washers and warp thin-wall PVC traps.",
    },
    {
      q: "Why do plumbers strongly warn against pouring chemical drain openers into a backed-up kitchen sink?",
      a: "Caustic sodium hydroxide or sulfuric acid gel cleaners rarely cut through a solid 10-foot grease plug — instead, they sit trapped in standing sink water as a severe chemical burn hazard. When the plumber opens the P-trap or spins a cable, splashing chemical water can burn skin and eyes, and the acid corrodes older brass/cast-iron traps.",
    },
    {
      q: "When is mini hydro jetting better than standard cable snaking for a kitchen drain?",
      a: "A mechanical cable pokes a 1/2-inch to 1-inch hole through thick soft grease, which often closes back up within weeks (known as 'grease mush'). A 1/4-inch flexible kitchen hydro-jetter blasts 1,500–2,500 PSI warm water backward around 360 degrees, emulsifying and flushing the entire waxy coating off the pipe walls all the way to the vertical stack.",
    },
    {
      q: "Can a clogged dishwasher air gap or kinked drain hose mimic a blocked kitchen drain?",
      a: "Yes. If water shoots out of the small chrome air-gap cylinder on your countertop or pools in the bottom of the dishwasher while the sink itself drains fast, the clog is isolated to the corrugated dishwasher hose or disposal inlet knockout — a quick 15-minute clearing rather than a full branch-line snake.",
    },
  ],

  "shower-and-bathtub-drain-clogs": [
    {
      q: "Why does my bathtub drain slowly even after I pulled hair out of the strainer?",
      a: "In bathtubs, hair and thick conditioner residue frequently tangle deeper inside the mechanical trip-lever stopper linkage, the crossbars at the waste shoe, or an older buried 'drum trap' in pre-1970 homes. Surface zip-tools only reach 18 inches and often compact deeper soap-and-hair plugs tighter.",
    },
    {
      q: "Why does my shower or tub gurgle whenever I flush the bathroom toilet?",
      a: "Gurgling from a tub or shower drain when the toilet flushes is a classic warning sign of a partial blockage in the shared bathroom branch line or a clogged roof plumbing vent. Because wastewater cannot push air smoothly down the drain, it pulls air backward through the nearest water trap — meaning a full backup is usually close behind.",
    },
    {
      q: "How does a plumber snake a bathtub without damaging the finish or pulling up the drain shoe?",
      a: "Instead of trying to force a steel auger around the tight 90-degree turn at the tub floor strainer, a plumber removes the two screws on the overflow faceplate higher up on the tub wall. That gives a straight vertical shot straight down into the P-trap and horizontal branch line with zero scratching of porcelain or acrylic.",
    },
    {
      q: "What is an old cast-iron drum trap, and why do older tubs clog constantly because of it?",
      a: "Homes built before the 1960s often used cylindrical cast-iron or lead drum traps instead of modern self-scouring P-traps. Hair and sludge collect inside the wide cylinder and standard drain snakes coil up inside it instead of passing out the outlet. Modernizing the trap to a 1-1/2-inch or 2-inch PVC P-trap eliminates chronic slow drainage.",
    },
    {
      q: "Are enzyme drain treatments safe for preventing hair and soap clogs in shower lines?",
      a: "Bio-enzymatic treatments containing harmless bacteria and enzymes are safe for all pipes and septic systems and help digest soap scum and body oils monthly, though they cannot dissolve an already solid hair-and-grease blockage. Combining a mesh hair catcher over the drain with periodic enzyme use prevents most clogs.",
    },
  ],

  "toilet-base-leaks-and-flange-repairs": [
    {
      q: "How can I tell if water around my toilet base is a bad wax ring vs. tank condensation or a supply leak?",
      a: "Dry the floor completely, press dry toilet paper around the cold-water supply line, tank-to-bowl bolts, and back of the porcelain tank, then flush twice. If the supply fittings and tank exterior stay bone dry while clean or murky water seeps from beneath the porcelain foot right after flushing, the wax seal beneath the bowl has failed.",
    },
    {
      q: "Why does a rocking or slightly loose toilet inevitably start leaking?",
      a: "A traditional wax ring is soft and non-elastic — once compressed, it does not bounce back. Every time an unshimmed or loose toilet tilts even a millimeter when someone sits down, it breaks the wax seal permanently, letting flush water escape into the subfloor and allowing sewer gas into the bathroom.",
    },
    {
      q: "What happens if my closet flange is sitting below the finished height of a new tile floor?",
      a: "When tile or luxury vinyl is installed around an existing toilet without raising the flange, a single standard wax ring is often too thin to seal the gap reliably. A plumber solves this properly by stacking an approved flange-extension spacer kit sealed with silicone, or using an extra-thick reinforced wax/rubber hybrid ring secured with brass closet bolts.",
    },
    {
      q: "Can a cracked cast-iron or PVC toilet flange be repaired without tearing up the ceiling below?",
      a: "In most cases, yes. Plumbers carry stainless-steel repair rings, twist-and-set compression flanges, and bolt-slot spanner plates that anchor solidly through the damaged rim into the wood subfloor or concrete slab — restoring rock-solid clamping strength in under an hour without cutting open the downstairs ceiling.",
    },
    {
      q: "Should the base of a toilet be caulked all the way around after resetting?",
      a: "Plumbing codes require sealing the front and sides of the toilet base with silicone/acrylic caulk for sanitation and stability, while leaving a small 1- to 2-inch uncaulked gap at the very back. That hidden weep gap ensures that if the wax ring ever fails years later, you see water immediately instead of discovering rotted joists months too late.",
    },
  ],

  "running-toilets-and-weak-flushes": [
    {
      q: "Why does my toilet randomly turn on by itself for 5 seconds every half hour?",
      a: "That 'phantom flush' happens when water slowly leaks past a warped flapper, worn canister gasket, or cracked flush-valve seat from the tank into the bowl. Once the tank water level drops roughly half an inch, the fill valve automatically opens to top it back up — quietly wasting 100 to 300 gallons a day.",
    },
    {
      q: "Why does my toilet have a weak, swirling flush even though it isn't clogged?",
      a: "Three issues cause sluggish flushes without an active clog: hard-water calcium crust plugging the tiny rim-feed jets and bottom siphon jet inside the bowl, a flapper closing too early because of a slack lift chain, or a tank water line adjusted too low below the overflow tube mark.",
    },
    {
      q: "Do in-tank bleach drop-in tablets actually damage toilet parts?",
      a: "Yes — chlorine bleach tablets dissolve into a concentrated chemical bath inside the tank that eats away rubber flappers, neoprene tank-to-bowl gaskets, and silicone seals in months instead of years, causing leaks and voiding warranties on almost every major toilet brand including TOTO, Kohler, and American Standard.",
    },
    {
      q: "How do I know whether to rebuild my toilet tank or replace the entire toilet?",
      a: "If the porcelain bowl and tank have no hairline cracks and the toilet is a modern 1.28–1.6 GPF model, a full tank rebuild (fill valve, flapper/flush seal, tank bolts, braided supply line) is inexpensive and restores like-new performance. If it is a pre-1994 3.5+ GPF water-hog or has weak old trapway geometry that clogs constantly, replacing the whole toilet saves water every flush.",
    },
    {
      q: "What causes a loud foghorn noise or whistling sound while the toilet tank refills?",
      a: "A high-pitched screech, foghorn vibration, or slow trickle during refill comes from a worn diaphragm inside the fill valve or a partially closed/corroded wall shutoff valve. Replacing the fill valve (typically a $15 part) and upgrading an old multi-turn gate stop to a 1/4-turn brass ball valve fixes the noise completely.",
    },
  ],

  "bidet-and-smart-toilet-installation": [
    {
      q: "Do all bidet toilet seats need an electrical outlet next to the toilet?",
      a: "Only heated electric bidets and integrated smart toilets (like TOTO Washlet or Kohler Veil) require a dedicated 120V GFCI electrical outlet within about 3 feet of the base. Non-electric cold-water bidet attachments run strictly off household water pressure and need no electricity — though warm-water electric models are much more comfortable in winter.",
    },
    {
      q: "Why are skirted (one-piece) toilets harder when installing a bidet seat?",
      a: "Skirted toilets hide the bottom of the fill valve and mounting bolts inside smooth porcelain walls. Installing a bidet T-valve on a skirted toilet often requires an alternative adapter installed down at the wall angle stop (3/8-inch compression tee) and top-mount expanding rubber bolt anchors rather than standard under-bowl wingnuts.",
    },
    {
      q: "What rough-in measurement do I need to check before ordering a full smart toilet?",
      a: "Measure from the finished drywall (not the baseboard) straight to the center of the toilet's floor mounting bolts. Standard US rough-in is 12 inches, though older homes occasionally have 10-inch or 14-inch rough-ins. Integrated smart toilets also specify exact clearances for where the wall water shutoff and GFCI outlet must sit so the skirt doesn't collide with the valve.",
    },
    {
      q: "Do electric smart toilets need a dedicated electrical circuit, or can they share the bathroom GFCI?",
      a: "Many instant-heating bidet seats pull 1,200 to 1,400 watts during a wash/dry cycle — nearly the entire capacity of a 15-amp circuit. If someone runs a hair dryer at the bathroom vanity at the same time, a shared 15-amp circuit will trip. Running a dedicated 15A or 20A GFCI circuit ensures reliable operation.",
    },
    {
      q: "Can a bidet seat cause backflow contamination into my home's drinking water?",
      a: "Reputable IAPMO/ASSE-listed bidet seats and smart toilets incorporate certified internal air gaps and dual check valves specifically engineered to prevent back-siphonage. Avoid unlisted ultra-cheap handheld sprayers without a code-approved vacuum breaker or shutoff valve, as constant full pressure on cheap trigger wands is also a major source of bathroom floods.",
    },
  ],

  "pot-filler-and-touchless-kitchen-faucets": [
    {
      q: "Should a kitchen pot filler be connected to the cold-water line or the hot-water line?",
      a: "Always cold water. Cold tap water contains fewer dissolved metals and sediment than water that has sat inside a hot water heater, tastes fresher for cooking, and eliminates waiting 45 seconds for hot water to travel to the range. Cold supply lines also reduce scale buildup inside the dual-joint swing arm.",
    },
    {
      q: "Is it safe to install a pot filler on an exterior wall in a cold climate?",
      a: "Only with strict freeze protection. Running a dead-end cold water line inside an exterior wall behind a stove risks a hidden winter freeze burst. In freezing climates, plumbers either fur out the wall with rigid foam insulation behind the pipe, route PEX inside the conditioned thermal envelope, or place an accessible inline shutoff valve in an adjacent cabinet.",
    },
    {
      q: "What is the standard rough-in height for a wall-mounted pot filler above a gas or induction range?",
      a: "Most pot fillers are roughed in 12 to 18 inches above the stove grates (roughly 48 to 54 inches above the finished floor) so tall stockpots fit easily underneath the folded nozzle while keeping the brass valve clear of intense burner heat. Always confirm your exact tall-pot height and range backsplash clearance before tiling.",
    },
    {
      q: "What happens to a touchless kitchen faucet when the batteries die or the power goes out?",
      a: "Quality touchless faucets (Moen MotionSense, Delta Touch2O, Kohler Sensate) include a manual bypass mode or mechanical handle override so you still have water if the AA batteries die or a power outage hits. Battery packs typically last 12–18 months, or your plumber can add an AC plug-in adapter under the sink.",
    },
    {
      q: "Why does installing a pot filler require solid wood blocking and a drop-ear elbow?",
      a: "A 22-inch articulated brass swing arm exerts substantial leverage every time you extend and fold it. Securing a brass drop-ear 90-degree elbow directly to solid 2×6 stud blocking behind the tile prevents the pipe nipple from flexing, loosening inside the wall, and causing a hidden leak behind your range.",
    },
  ],

  "frost-free-outdoor-faucets": [
    {
      q: "Why does my outdoor faucet only leak inside the basement when I turn the garden hose ON?",
      a: "That is the exact signature of a freeze-split frost-free sillcock. On a frost-free faucet, the actual shutoff washer sits 8 to 12 inches inside the warm house. If a garden hose was left attached during a freeze, trapped water splits the copper barrel tube downstream of that interior washer — so it stays dry when shut off, then sprays water inside the wall/rim joist the moment you open the handle.",
    },
    {
      q: "Why did my 'frost-free' outdoor faucet still freeze and burst over the winter?",
      a: "Almost always for one of two reasons: a garden hose, splitter, or quick-connect was left attached during a freeze (preventing the barrel from draining out after shutoff), or the faucet was installed pitched slightly backward toward the house instead of sloping 1/4-inch downward toward the exterior so water stayed pooled inside the stem.",
    },
    {
      q: "What is the plastic cap on top of my outdoor spigot that sprays water when I turn it off?",
      a: "That is an anti-siphon vacuum breaker required by modern plumbing code. It stops dirty water from a garden hose sitting in a puddle or fertilizer sprayer from siphoning backward into your home's drinking water if street pressure drops. A brief spit when shutting off is normal; constant spraying while running means the inexpensive rubber float/cap kit needs replacement.",
    },
    {
      q: "How does a plumber choose the right length (8\", 10\", or 12\") frost-free sillcock?",
      a: "The stem must extend completely through the exterior siding, sheathing, rim joist, and wall insulation so the shutoff seat rests well inside heated conditioned space. In thicker brick-veneer walls or deep northern rim joists, a 10-inch or 12-inch frost-free sillcock prevents cold bridging from freezing the valve seat.",
    },
    {
      q: "Can a plumber replace a burst outdoor hose bib if my basement ceiling is finished drywall?",
      a: "When the interior connection is buried behind finished drywall, the plumber cuts a neat access opening (typically 8×8 or 12×12 inches) directly behind the spigot to unsolder/uncrimp the failed pipe and pressure-test the new stem — and can install a clean paintable plastic access panel afterward so you never have to cut drywall again.",
    },
  ],

  "shower-temperature-and-valve-problems": [
    {
      q: "Why does my shower scald me whenever someone flushes a toilet or runs the washing machine?",
      a: "When another fixture draws cold water, cold-line pressure drops momentarily. Modern pressure-balancing shower valves contain a sliding spool inside the cartridge that instantly throttles hot water to match. If the spool is seized with hard-water mineral scale — or if you still have a vintage two-handle valve with no anti-scald protection — scalding hot water surges through the showerhead.",
    },
    {
      q: "Can my shower leak or temperature problem be fixed with a cartridge swap instead of breaking tile?",
      a: "About 85% of the time, yes. On major brands (Moen Posi-Temp, Delta MultiChoice, Kohler Rite-Temp, Grohe), removing the handle and trim escutcheon exposes the replaceable inner cartridge. You only need a full rough-in valve body replacement if the brass housing is cracked, obsolete with discontinued parts, or you are switching brands/styles.",
    },
    {
      q: "How do plumbers replace a full shower valve body without ruining expensive shower tile?",
      a: "First choice is always accessing the plumbing from the opposite side of the wet wall — cutting a clean square in closet or bedroom drywall behind the shower. When the opposite wall is exterior brick or another tiled shower, plumbers use an oversized 'remodel cover plate' (smitty plate) that neatly hides a clean circular cut in the shower wall.",
    },
    {
      q: "Why is my shower only getting lukewarm even though the bathroom sink right next to it is piping hot?",
      a: "The rotational high-temperature limit stop inside the shower valve is either set too low (a common summer-vs-winter mismatch as incoming cold water gets colder), or the pressure-balancing cartridge's internal hot port is clogged with sediment or failing O-rings, allowing cold water to cross over into the hot side.",
    },
    {
      q: "What is the difference between a pressure-balancing valve and a thermostatic shower valve?",
      a: "A single-handle pressure-balancing valve keeps temperature steady during pressure drops by mixing hot and cold ratio automatically. A thermostatic valve uses a wax thermoelement to hold an exact preset temperature (e.g., 104°F) independently of volume — letting you turn water on/off without ever re-adjusting the temperature dial, which is ideal for multi-head or luxury showers.",
    },
  ],

  "garbage-disposal-failures": [
    {
      q: "How do I know if my humming garbage disposal just needs unjamming vs. a full replacement?",
      a: "A humming motor means power is reaching the unit, but a hard object (bone fragment, fruit pit, utensil, or rusted flywheel) has locked the impeller plate. If turning power off and rotating the bottom 1/4-inch hex socket with an Allen wrench frees the shaft and it runs smoothly without leaking, it's saved. If it trips the breaker immediately, won't turn, or leaks from the bottom seams, replace it.",
    },
    {
      q: "Why is water leaking from the very bottom of my garbage disposal casing?",
      a: "When water drips out of the bottom motor housing or around the red reset button (not from the sink flange or dishwasher hose clamps), the internal shaft seal between the grinding chamber and electric motor has worn out. Internal disposal seals are not repairable — continuing to run it risks electrical shock and under-cabinet water damage.",
    },
    {
      q: "What horsepower (1/2 HP vs. 3/4 HP vs. 1 HP) garbage disposal should I install?",
      a: "Budget 1/3 HP and 1/2 HP units use galvanized steel grind chambers that rust out in 4–7 years and jam easily. Upgrading to a 3/4 HP stainless-steel model (such as InSinkErator Evolution or Moen GX Pro) runs dramatically quieter, lasts 10–15 years, resists corrosion, and grinds fibrous scraps far more reliably.",
    },
    {
      q: "Why did my dishwasher stop draining right after someone installed a new garbage disposal?",
      a: "Every brand-new garbage disposal ships with a solid plastic knockout plug sealed inside the side dishwasher inlet stub. If the installer forgets to knock that plug out with a screwdriver and hammer (and remove the loose plastic disc from inside the chamber) before clamping the dishwasher hose on, the dishwasher has nowhere to pump its drain water.",
    },
    {
      q: "Is it safe to use a garbage disposal if my home is on a private septic tank?",
      a: "Septic pros generally advise minimizing disposal use or choosing a septic-assist model, because finely ground food solids increase scum/sludge accumulation in the septic tank by up to 50% — meaning you must pump the septic tank more frequently to protect your drain field.",
    },
  ],

  "pressure-regulators-and-noisy-pipes": [
    {
      q: "What is the safe water pressure range for a home, and how do I test mine?",
      a: "Ideal residential static water pressure is 50 to 65 PSI, and US plumbing codes (IPC/UPC) require a pressure-reducing valve whenever street supply pressure exceeds 80 PSI. You can test pressure in 10 seconds by screwing a $12 brass pressure gauge onto an outdoor hose bib or laundry spigot with all fixtures closed.",
    },
    {
      q: "Why do my water pipes make a loud banging noise right when the washing machine or faucet shuts off?",
      a: "That loud thump is hydraulic shock — called water hammer. When fast-closing solenoid valves (in washing machines, dishwashers, and ice makers) snap shut in milliseconds, moving water slams to a halt and sends a high-pressure shockwave rattling loose pipes inside walls. Installing piston-style AA water hammer arrestors right at those valves absorbs the shock instantly.",
    },
    {
      q: "How long does a residential pressure-reducing valve (PRV) last before it fails?",
      a: "Most brass residential PRVs last 7 to 12 years depending on local mineral hardness and sediment. They fail in one of two ways: the internal rubber diaphragm weakens and lets full street pressure (90–140 PSI) surge into your home, or the spring/screen clogs and chokes the entire house down to a weak trickle.",
    },
    {
      q: "Why does replacing a PRV almost always require checking or adding a thermal expansion tank?",
      a: "A pressure-reducing valve acts like a one-way check valve, creating a 'closed plumbing system.' When your water heater heats a tank of cold water, the water expands — and without a properly pressurized thermal expansion tank to absorb that volume, pressure spikes past 120+ PSI and forces the water heater's T&P relief valve to drip.",
    },
    {
      q: "Can a failing pressure regulator cause my toilets to run and faucets to drip randomly?",
      a: "Yes. Excess pressure above 80 PSI overpowers toilet fill-valve seals, wears out ceramic faucet cartridges prematurely, stresses braided appliance supply hoses, and voids manufacturer warranties on water heaters and dishwashers. Fixing the PRV stops multiple mystery drips at once.",
    },
  ],

  "gas-lines-for-household-equipment": [
    {
      q: "If I smell rotten eggs inside my home, should I call a plumber first or the gas utility?",
      a: "Evacuate everyone immediately without flipping light switches, unplugging appliances, or starting a car in the garage. Once safely outside and away from the house, call 911 and your local gas utility's emergency leak line first — they shut off the meter and make the scene safe for free. Once the utility tags the line shut, call a licensed gas-certified plumber to locate, repair, pressure-test, and restore service.",
    },
    {
      q: "Why does adding a standby generator or tankless heater often require a gas meter upgrade?",
      a: "A 22 kW standby generator can consume 250,000–300,000 BTU/hr at full load — more than a furnace, water heater, and stove combined. A licensed gas fitter calculates total household BTU demand and pipe length; if your existing 250 CFH utility meter or 3/4-inch trunk cannot supply that volume, your gas company upgrades the meter (or raises delivery pressure to 2 PSI with regulators).",
    },
    {
      q: "What is the difference between black-iron pipe and yellow corrugated CSST for indoor gas lines?",
      a: "Rigid black-iron steel pipe is heavy-duty, impact-resistant, and traditional for exposed runs and manifolds, though threading every joint takes more labor. Flexible yellow or black-jacketed CSST (corrugated stainless-steel tubing) snakes quickly through joists with fewer concealed joints — but requires strict electrical bonding and grounding per NEC/IFGC code to guard against lightning punctures.",
    },
    {
      q: "What is a municipal gas pressure test ('green tag' inspection), and why is it mandatory?",
      a: "After repairing a leak or extending a new gas branch, the plumber isolates the piping, pumps air into it (typically 3 to 15 PSI depending on local code) on a calibrated dial gauge, and leaves it pressurized for the city inspector to verify zero pressure drop. The utility legally will not unlock a tagged meter without the inspector's green-tag release.",
    },
    {
      q: "Can a standard flexible yellow appliance connector be run through a floor or wall to a gas stove or grill?",
      a: "No — fuel gas code strictly prohibits running corrugated appliance flex connectors through walls, floors, cabinetry partitions, or ceilings. Hard piping (or listed CSST) must penetrate the wall and end at an accessible manual shutoff valve and sediment trap right behind the appliance, with only a short listed flex whip connecting the final few feet.",
    },
  ],

  "basement-bathroom-sewage-ejector-pumps": [
    {
      q: "What is the difference between a sump pump and a basement sewage ejector pump?",
      a: "A sump pump sits in an open or loosely covered pit and only moves clear groundwater from perimeter foundation drains. A sewage ejector pump sits inside a completely airtight, bolted, and roof-vented basin and has a heavy 2-inch discharge capable of passing 2-inch solid waste from basement toilets, showers, and laundry sinks up into the overhead main sewer stack.",
    },
    {
      q: "Why is my basement sewage ejector basin giving off a sewer odor?",
      a: "Sewer odors around a basement ejector pit almost always come from a dried-out or missing foam lid gasket, unsealed grommets around the 2-inch discharge/vent pipes, or a disconnected/clogged 2-inch vent stack. Never rely on caulk alone — the cover must bolt down onto an intact rubber perimeter gasket to stay gas-tight.",
    },
    {
      q: "How long does a cast-iron residential sewage ejector pump normally last?",
      a: "A commercial-grade cast-iron 1/2 HP sewage pump (such as Zoeller, Liberty, or Goulds) averages 7 to 12 years of reliable service. The piggyback float switch usually wears out first around year 5–8; replacing a stuck float switch early can save the motor from burning out dry.",
    },
    {
      q: "What happens if the check valve on a sewage ejector discharge line fails?",
      a: "The check valve stops vertical columns of pumped sewage from draining straight back down into the pit once the pump shuts off. If it sticks open, the pump short-cycles every few seconds until the motor overheats; if it slaps shut violently, you hear loud banging (water hammer) that a quiet spring-loaded silent check valve fixes.",
    },
    {
      q: "Can I add a battery backup to a basement sewage ejector pump for power outages?",
      a: "Standard 12V battery backup sump pumps cannot handle raw sewage solids, though AC inverter backup systems (such as a deep-cycle AGM battery paired with a dedicated pump inverter) or a whole-house standby generator can keep a 1/2 HP sewage ejector running during outages. Otherwise, avoid flushing basement toilets until power returns.",
    },
  ],
};

export function getSymptomGuideFaqs(slug: string): FaqItem[] {
  return SYMPTOM_GUIDE_FAQS[slug] ?? [];
}
