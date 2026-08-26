import { Activity, Battery, Factory, Leaf, Server, Wheat, type LucideIcon } from "lucide-react";

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  category: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  location?: string;
  year?: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics?: CaseStudyMetric[];
  testimonial?: { quote: string; author: string; role?: string };
  cta: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "geltec-bangalore",
    client: "Geltec, Bangalore",
    industry: "Pharma · Softgel Capsules",
    category: "Pharmaceutical",
    icon: Activity,
    title: "Precision RH control across a 19,500 sq. ft. softgel capsule facility",
    summary:
      "Dehumidifiers and AHUs hold designed temperature, humidity and positive pressure with filtered air across the full production block.",
    location: "Bangalore, India",
    challenge:
      "Softgel capsule manufacturing tolerates very little variation in humidity: too high and capsules stick or soften during forming, too low and the gelatin shell cracks. Geltec needed its entire 19,500 sq. ft. production block held at a designed temperature and RH, with positive pressure and filtered air, across every shift and every season, a process where room conditions are critical to product quality.",
    solution:
      "Casilica engineered and installed dehumidifiers and AHUs sized to the block's actual moisture load, maintaining designed temperature, humidity and positive pressure with filtered air throughout the production area.",
    results: [
      "Designed temperature and RH held consistently across the full 19,500 sq. ft. block",
      "Positive pressure and filtered air maintained throughout production",
      "Repeat orders placed for additional areas of the facility",
    ],
    metrics: [
      { label: "Production area", value: "19,500 sq. ft." },
      { label: "Client status", value: "Repeat orders placed" },
    ],
    cta: "Talk to us about RH control for softgel or pharmaceutical production.",
  },
  {
    slug: "li-ion-electrode-dry-room",
    client: "Li-ion Electrode Line",
    industry: "Battery · Dry Room",
    category: "Energy & EV",
    icon: Battery,
    title: "Ultra-low dew point dry room for lithium-ion electrode manufacturing",
    summary:
      "Placeholder — final dew point specification and system configuration to be added once project details are confirmed.",
    challenge:
      "Placeholder: describe the moisture sensitivity of this electrode process and why standard dehumidification wasn't sufficient.",
    solution:
      "Placeholder: describe the dry-room design, rotor platform and controls configuration once finalised.",
    results: ["Placeholder — dew point achieved", "Placeholder — production outcome"],
    metrics: [
      { label: "Target dew point", value: "−[XX]°C" },
      { label: "Status", value: "System configuration pending" },
    ],
    cta: "Ask us about dry-room design for lithium-ion cell or battery pack manufacturing.",
  },
  {
    slug: "rajnigandha-tobacco-katha",
    client: "Rajnigandha",
    industry: "Tobacco & Katha Manufacturing",
    category: "Food & Beverage",
    icon: Leaf,
    title: "Humidity control for Katha & tobacco storage and processing",
    summary:
      "A custom dehumidifier sized to the space cut spoilage and wastage significantly and extended shelf life across storage and processing rooms.",
    location: "India",
    challenge:
      "High ambient humidity was causing moisture absorption, spoilage and loss of aroma in Rajnigandha's Katha and tobacco storage and processing rooms, eroding shelf life and product quality.",
    solution:
      "We ran a site inspection and moisture load calculation, then designed and installed a custom industrial dehumidifier sized specifically for the space.",
    results: [
      "Spoilage and wastage dropped significantly",
      "Shelf life extended",
      "Aroma and product quality preserved in storage",
    ],
    metrics: [{ label: "Outcome", value: "Spoilage reduced, shelf life extended" }],
    cta: "Talk to Casilica about humidity control for tobacco, Katha or similar moisture-sensitive storage.",
  },
  {
    slug: "data-centre-corrosion-control",
    client: "Placeholder — Data Centre Operator",
    industry: "IT & Data Centres · Corrosion Prevention",
    category: "Technology & Infrastructure",
    icon: Server,
    title: "Humidity-driven corrosion control for a live server hall",
    summary:
      "Placeholder — client name and site figures to be added. Dehumidification holds ambient RH below the threshold where corrosion accelerates on exposed contacts and busbars.",
    challenge:
      "Placeholder: describe the corrosion risk observed on server racks, busbars or exposed contacts, and why the existing precision-cooling system wasn't addressing humidity on its own.",
    solution:
      "Placeholder: describe the dehumidification system sized to the server hall and how it was integrated with the existing cooling infrastructure.",
    results: ["Placeholder — corrosion incidents since install", "Placeholder — RH range achieved"],
    metrics: [{ label: "Status", value: "Case study details pending" }],
    cta: "Ask us about humidity-driven corrosion control for your data centre or server room.",
  },
  {
    slug: "seed-storage-viability",
    client: "Placeholder — Seed Processing Facility",
    industry: "Agriculture · Seed Storage",
    category: "Agriculture",
    icon: Wheat,
    title: "Protecting seed viability through drying and storage",
    summary:
      "Placeholder — client name and outcome figures to be added. Dehumidification held storage RH low enough to preserve germination rates between seasons.",
    challenge:
      "Placeholder: describe the moisture regain and viability loss the facility was seeing in stored seed stock between processing and dispatch.",
    solution:
      "Placeholder: describe the drying and storage-area dehumidification system installed and how it was sized to the facility.",
    results: ["Placeholder — germination rate maintained", "Placeholder — storage loss reduced"],
    metrics: [{ label: "Status", value: "Case study details pending" }],
    cta: "Talk to us about moisture control for seed drying, processing or storage.",
  },
  {
    slug: "tyre-creel-room-moisture-control",
    client: "Placeholder — Tyre Manufacturer",
    industry: "Manufacturing · Tyre & Creel Room",
    category: "Manufacturing",
    icon: Factory,
    title: "Stable moisture content for textile cord in a tyre creel room",
    summary:
      "Placeholder — client name and outcome figures to be added. Dehumidification holds textile cord and bead wire at the moisture content the carcass-build process needs.",
    challenge:
      "Placeholder: describe the moisture regain affecting textile cord or bead wire before it went into the tyre carcass, and its effect on build quality or rejection rate.",
    solution:
      "Placeholder: describe the creel-room dehumidification system installed and how it was sized to the room's moisture load.",
    results: ["Placeholder — build quality outcome", "Placeholder — rejection rate change"],
    metrics: [{ label: "Status", value: "Case study details pending" }],
    cta: "Speak with Casilica about creel room or wire storage humidity control.",
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
