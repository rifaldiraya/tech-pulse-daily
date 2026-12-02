---
title: "Kyber Galaxy: Nvidia and SpaceX Put a Supercomputer in Orbit, With the Bill Still on Earth"
slug: "nvidia-spacex-kyber-galaxy-orbital-rack"
description: "Nvidia's space-qualified Vera Rubin rack is smaller, cableless and radiation-hardened, and it is due to fly with SpaceX in 2027. The hard parts are heat, collateral and the economics of inference beyond the grid."
category: "Hardware"
tags:
  - Nvidia
  - SpaceX
  - Kyber Galaxy
  - Orbital Data Centers
  - AI Infrastructure
  - Vera Rubin
author: "TechPulse Admin"
publishedAt: "2026-12-02"
updatedAt: "2026-12-02"
featured: true
popular: false
coverImage: "/images/articles/nvidia-spacex-kyber-galaxy-orbital-rack.png"
coverImageAlt: "Illustration of a navy satellite rack with solar wings and an orange circuit trace on cream paper"
readingTime: 9
draft: false
schemaType: NewsArticle
---

# Kyber Galaxy: Nvidia and SpaceX Put a Supercomputer in Orbit, With the Bill Still on Earth

Nvidia spent Tuesday morning doing what hardware companies do when the terrestrial market gets crowded: it moved the launch event into orbit.

At GTC in Washington, D.C., the company announced NVIDIA Space Computing, a full-stack platform built around **Kyber Galaxy**, a space-qualified version of its Vera Rubin NVL72 rack co-designed with SpaceX. Nvidia says the system will fly next year aboard SpaceX's solar-powered Starmind satellites, where it will process Earth-observation data and take on inference work from customers on the ground.

"Space is the next frontier for accelerated computing," Ian Buck, Nvidia's vice president of hyperscale and high-performance computing, said in the announcement. "Designed in partnership with SpaceX, Kyber Galaxy will bring Vera Rubin accelerated computing into orbit."

Elon Musk framed the project as the logical endpoint of cheap launch. "The most economically compelling place to put compute will be space," he said. "Unlocking full rocket reuse with Starship will make it possible to deliver SpaceX's Starmind satellites with super-compute to orbit at a scale that was once unimaginable."

Both statements are ambition dressed as a roadmap. The hardware, however, is real enough to examine.

## What Nvidia actually announced

Kyber Galaxy keeps the terrestrial topology: 72 Rubin GPUs and 36 Vera CPUs joined by NVLink into one accelerated system. What changes is everything around them.

| Component | Kyber Galaxy |
| --- | --- |
| Compute | 72 NVIDIA Rubin GPUs, 36 NVIDIA Vera CPUs, NVLink |
| Footprint | One-third the volume of the terrestrial Vera Rubin NVL72 |
| Chassis | Cableless enclosure, low-outgassing materials |
| Reliability | Radiation tolerance, single-event upset recovery |
| Power | 100% solar, via SpaceX's Starmind satellites |
| Cooling | Liquid loops feeding deployable radiators |
| Software | CUDA, TensorRT-LLM, cuDNN, GeoNeMo, cuGeo, cuRF |
| Orbit | Low Earth orbit |
| First launch | 2027, with SpaceX |

The cableless detail is not cosmetic. Cables are a liability in a launch environment and a maintenance headache in a sealed spacecraft. Nvidia says the redesign let it match the compute density of the ground-based rack in a third of the space, which is what makes it viable as a commercial payload rather than a bespoke science experiment.

The thermal design is the most interesting engineering claim. In orbit there is no air to convect heat away and no river to cool a plant. The rack's liquid loops dump waste heat into deployable radiators, which radiate it into the vacuum. That works — every satellite does it — but the scale is different when the payload is a rack of accelerators rather than a telecom transmitter.

## Why orbit, and why now

The pitch rests on three arguments, and only the first is uncontroversial.

The first is power. Terrestrial data centres are increasingly constrained by grid interconnection queues, land, water and local opposition. Sunlight in low Earth orbit is plentiful and does not require a utility contract. Nvidia's release describes orbital data centres as "beyond the power and cooling requirements of Earth-based infrastructure," which is a polite way of saying the company has run out of easy places to plug in.

The second is proximity. Satellites collect far more imagery than they can downlink or analyse onboard. Putting inference next to the sensor reduces the bandwidth needed to turn raw pixels into answers, which matters for disaster response, climate monitoring and geospatial intelligence.

The third is scale. SpaceX has FCC authorisation to deploy up to one million Starmind satellites by 2040, and the first is expected to launch next year. Musk's argument is that full Starship reuse collapses the cost of putting mass in orbit. If that holds, compute becomes another payload category.

The second and third arguments are plausible. The first is the one Nvidia is really selling: a way around the physical and political limits of building on Earth.

## The fine print

Nvidia's announcement is carefully worded. The Decoder notes that the company describes many features as still in development and makes no firm delivery commitment. That is normal for a reference architecture, and it is also a warning against reading the press release as a shipping product.

There are already small inconsistencies. Nvidia's release specifies 36 Vera CPUs; CNBC's report said 32. The discrepancy is trivial on its own, but it is the kind of detail that tends to drift when a product is being described faster than it is being built.

The naming is another caution. "Kyber" is also the name of Nvidia's next-generation terrestrial rack architecture, which SemiAnalysis reported in July had slipped to 2028 over difficulties manufacturing its midplane PCB — a report Nvidia denied at the time. Kyber Galaxy is a different design built on Vera Rubin NVL72, not the delayed NVL144 rack, but the shared name is a reminder that Nvidia's roadmaps have been slipping.

And the announcement landed in an awkward week for the company's leadership. Interim CEO Colette Kress spent the same day telling investors that growth plans were "completely still intact" after Jensen Huang's resignation, while Fortune reported that SEC scrutiny could bring more attention to Nvidia's governance. A space debut is a useful distraction from a terrestrial problem.

## The collateral problem

The strangest obstacle to orbital compute is not physics. It is credit.

SpaceX signed a **$40 billion debt deal** in October to buy GPUs, according to CNBC and The Decoder, with the transaction expected to close in the first half of 2027. The Financial Times reported in November that Musk's lenders want safeguards against sending AI chips used as loan collateral into space.

You can see their point. A lender can repossess a rack in a Memphis data centre. A rack in low Earth orbit is beyond the reach of a repo team, difficult to insure, and impossible to inspect without a launch. Orbital assets depreciate on a schedule set by radiation damage and deorbit rules, not by resale value.

That tension runs through the whole project. Nvidia is not a neutral supplier here: it invested in xAI, which SpaceX acquired in 2026, making the chipmaker a major SpaceX shareholder. SpaceX, meanwhile, runs its existing data centres in places like Memphis, builds "exclusively on Nvidia," develops models through its SpaceXSI subsidiary and resells compute to customers including Anthropic.

A vendor that is also an investor, a supplier and a launch partner is a concentration risk dressed as vertical integration. If orbital compute works, the arrangement is visionary. If it slips, the same structure makes the write-down harder to untangle.

## The physics bill

The engineering case deserves the same scrutiny as the financing.

A rack-class AI system is a six-figure-watt load. In space, every watt of waste heat must be radiated. The Stefan-Boltzmann law sets the ceiling: at 300 K, an ideal black surface radiates about 459 W per square metre, and a two-sided flat plate roughly double that. Real radiators, with view factors, sunlight absorption and temperature drop across the loop, do worse — often in the 300 to 500 W/m² range.

Run the numbers on a 150 kW rack at 350 W/m² and you need roughly 430 square metres of radiator. That is larger than the solar array on many commercial satellites. Nvidia's deployable radiators will have to be big, robust and precisely oriented, and every square metre adds mass that Starship has to lift.

Solar power has a similar shape. The solar constant at one astronomical unit is about 1,361 W/m². A 30% efficient array, pointed correctly and derated for packing, temperature and degradation, delivers a few hundred watts per square metre. A 150 kW load implies a solar array in the same order of magnitude as the radiator — hundreds of square metres of structure.

None of this makes orbital compute impossible. It makes it a mass and area problem, which is exactly the kind of problem cheap launch solves. But it also explains why the first customers will be narrow: Earth observation, defence, maritime tracking, disaster response — workloads where the answer is worth more than the bandwidth, and where a satellite is already up there.

The rest of the list is familiar space engineering: radiation-induced bit flips, limited servicing, thermal cycling, debris and end-of-life deorbit. Nvidia's single-event upset recovery is a mitigation, not immunity. A GPU is a large array of state, and state in orbit is fragile.

## What would make it work

Three things, in order of importance.

**A launch cadence that looks nothing like today's.** One million satellites by 2040 implies roughly 70,000 a year, or about 190 a day. Even allowing for the authorisation being aspirational, the tempo required is industrial, not exploratory. Starship has to become routine, cheap and reliable before orbital compute becomes routine, cheap and reliable.

**Customers who cannot wait for the grid.** Inference at the edge of a sensor network is the strongest use case. A defence or disaster-response agency that needs answers in minutes, not downlink windows, will pay a premium that a cloud region cannot match.

**Financing that understands the asset.** Lenders will need insurance products, performance guarantees and salvage terms for hardware that cannot be recovered. Nvidia and SpaceX can subsidise the first generation, but a market needs a second.

## What to watch

- **The first launch.** A 2027 date is a year away. Watch which vehicle flies, what payload mass it carries and whether the radiators deploy.
- **The power budget.** Nvidia has not published rack power or radiator area. Those numbers, not the GPU count, determine whether Kyber Galaxy is a data centre or a demonstration.
- **The FCC conditions.** A million-satellite authorisation will come with debris, coordination and deorbit requirements. Those constraints shape the design as much as physics does.
- **The loan terms.** If lenders carve GPUs out of the collateral pool, the financing cost of orbital compute rises before the first rack flies.
- **The terrestrial roadmap.** If Kyber slips again on Earth, the space variant inherits the delay.

## The rack is real. The business is not yet.

Kyber Galaxy is a credible piece of engineering. Shrinking an NVL72-class system to a third of its volume, removing the cables, hardening it against radiation and cooling it in vacuum is hard work, and Nvidia and SpaceX deserve credit for showing hardware rather than a render.

But the announcement is also a bet that three unproven things will arrive together: cheap heavy launch, plentiful orbital power and cooling at rack scale, and lenders willing to finance assets they cannot repossess. Any one of them slipping changes the economics.

For now, the honest summary is that Nvidia has moved the data centre's hardest problems — heat, capital and depreciation — from the ground to the sky without solving them. The rack is real. The bill is still on Earth.
