import {
  Anchor,
  BatteryCharging,
  Beaker,
  Building2,
  Factory,
  FlaskConical,
  PlugZap,
  Plane,
  Server,
  UtensilsCrossed,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  slug: string;
  category: string;
  title: string;
  description: string;
  subApplications: string[];
  /** Slugs into config/applications.ts — the root-cause problems this industry runs into. */
  relatedApplications?: string[];
  callout?: { title: string; description: string };
  cta: string;
};

export const industryCategories = [
  "Show All",
  "Life Sciences",
  "Energy & EV",
  "Manufacturing",
  "Aviation & Defence",
  "Process Industry",
  "Food & Beverage",
  "Agriculture",
  "Defence & Marine",
  "Commercial & Hospitality",
  "Utilities",
  "Technology & Infrastructure",
] as const;

export const categoryIcons: Record<string, LucideIcon> = {
  "Life Sciences": FlaskConical,
  "Energy & EV": BatteryCharging,
  Manufacturing: Factory,
  "Aviation & Defence": Plane,
  "Process Industry": Beaker,
  "Food & Beverage": UtensilsCrossed,
  Agriculture: Wheat,
  "Defence & Marine": Anchor,
  "Commercial & Hospitality": Building2,
  Utilities: PlugZap,
  "Technology & Infrastructure": Server,
};

export const industries: Industry[] = [
  {
    slug: "pharmaceutical",
    category: "Life Sciences",
    title: "Pharmaceutical",
    description: "Pharmaceutical manufacturing runs on tight environmental tolerances.",
    subApplications: [
      "General Pharmaceutical Manufacturing",
      "Tablet Coating, Compression & Packaging",
      "Dry Powder / Vial Filling",
      "Soft Gelatin Capsule Manufacturing",
      "Penicillin Packaging",
      "Gelatin Drying",
      "Clean Room Humidity Control",
      "Diagnostic Rooms & Research Labs",
    ],
    relatedApplications: ["condensation-prevention"],
    cta: "Talk to our design engineers about your facility's RH specification and layout.",
  },
  {
    slug: "lithium-battery-dry-rooms",
    category: "Energy & EV",
    title: "Lithium Battery Dry Rooms",
    description:
      "Lithium-ion cell manufacturing and battery assembly require some of the tightest humidity tolerances in industrial manufacturing: moisture reacts directly with lithium metal, affecting product safety, performance and shelf life.",
    subApplications: [
      "Cell Manufacturing Dry Rooms (ultra-low dew point)",
      "Battery Pack Assembly Areas",
      "Electrode Storage",
    ],
    callout: {
      title: "Technology Partnership",
      description:
        "Casilica DH Pvt. Ltd. partners with Seibu Giken DST (Sweden) for rotor technology used in ultra-low dew point lithium-ion cell manufacturing applications. This partnership brings decades of sorption dehumidification rotor expertise into dry-room systems engineered and delivered for the Indian market.",
    },
    relatedApplications: ["ultra-low-dew-point-drying"],
    cta: "Ask us about dry-room design for your cell manufacturing or battery assembly line.",
  },
  {
    slug: "automotive",
    category: "Manufacturing",
    title: "Automotive",
    description:
      "Automotive manufacturing and component storage involve several distinct humidity-sensitive processes, from paint-shop powder coating to precision parts storage.",
    subApplications: [
      "Powder Coating Areas",
      "Automobile Parts Storage",
      "Engine Testing Rooms",
      "Tyre Creel Room & Wire Storage (see the Tyre & Creel Room industry)",
    ],
    relatedApplications: ["corrosion-rust-control"],
    cta: "Get in touch to discuss RH requirements across your plant's different process zones.",
  },
  {
    slug: "aviation-defence",
    category: "Aviation & Defence",
    title: "Aviation & Defence",
    description:
      "Aviation and defence storage applications often involve high-value or safety-critical materials (munitions, aircraft components and navigational equipment) where moisture ingress carries outsized consequences.",
    subApplications: [
      "Military Arms & Ammunition Storage",
      "JET Engine Storage",
      "Instrument Landing System",
      "Explosives / Dynamite Storage",
    ],
    relatedApplications: ["corrosion-rust-control"],
    cta: "Contact Casilica for storage facility humidity control requirements; we can work within your existing safety and access protocols.",
  },
  {
    slug: "fertilizer-chemicals",
    category: "Process Industry",
    title: "Fertilizer & Chemicals",
    description:
      "Fertilizer bagging and chemical plant control rooms face two distinct moisture-related challenges: product caking or degradation in bagging areas, and corrosion of electronics in control rooms.",
    subApplications: ["Fertilizer Bagging Area", "Control Room Corrosion Prevention"],
    relatedApplications: ["corrosion-rust-control", "moisture-regain-prevention"],
    cta: "Speak with Casilica about humidity control for your bagging line or control room environment.",
  },
  {
    slug: "food-processing",
    category: "Food & Beverage",
    title: "Food Processing",
    description:
      "Food processing covers a wide range of moisture-sensitive operations (mixing, drying, packaging and storage) each with its own tolerance for humidity.",
    subApplications: [
      "Spray Drying",
      "Convenience & Health Food Processing",
      "Food Concentrate Processing & Packaging",
      "Sugar Manufacturing & Storage",
      "Snack Food Processing & Packaging",
      "Biscuit & Cookies Storage & Processing",
      "Cheese Processing Facilities",
      "Chips, Wafers & Namkeens",
      "Coffee Manufacturing",
      "Dehydrated Food",
      "Honey (Uncured) Drying",
      "Meat, Poultry & Seafood Processing",
      "Mushroom Drying",
      "Tea Withering, Rolling & Drying",
      "Tobacco Storage",
      "Yeast Making",
      "Supermarkets & Retail Cold Chain",
    ],
    relatedApplications: ["product-drying", "mould-mildew-fungus-prevention"],
    cta: "Tell us about your process line; we'll help identify where humidity control has the most impact on product quality.",
  },
  {
    slug: "seed-storage",
    category: "Agriculture",
    title: "Seed Storage",
    description: "Seed viability depends heavily on moisture content during storage.",
    subApplications: [
      "Seed Drying & Storage",
      "Seed Processing Facilities (cleaning, grading, treatment)",
    ],
    relatedApplications: [
      "product-drying",
      "mould-mildew-fungus-prevention",
      "moisture-regain-prevention",
    ],
    cta: "Discuss your seed storage facility's moisture control requirements with our team.",
  },
  {
    slug: "ice-cream",
    category: "Food & Beverage",
    title: "Ice Cream",
    description:
      "Ice cream manufacturing and cold storage involve constant contact between very cold surfaces and ambient air, a setup that produces condensation, frost buildup and ice formation unless humidity is actively managed.",
    subApplications: ["Ante-Rooms in Cold Storage", "Frost-Free Refrigerated Storage"],
    relatedApplications: ["condensation-prevention"],
    cta: "Ask us about ante-room dehumidification to reduce ice buildup and refrigeration load.",
  },
  {
    slug: "chocolate",
    category: "Food & Beverage",
    title: "Chocolate",
    description:
      "Chocolate is highly sensitive to humidity throughout tempering, moulding, enrobing and storage.",
    subApplications: [
      "Chocolate Tempering & Enrobing Lines",
      "Cocoa & Raw Material Storage",
      "Confectionery Manufacturing",
    ],
    relatedApplications: ["product-drying", "moisture-regain-prevention"],
    cta: "Talk to Casilica about humidity control for your chocolate production line or storage facility.",
  },
  {
    slug: "spices",
    category: "Food & Beverage",
    title: "Spices",
    description:
      "Spice processing and storage in India spans drying, grinding and packaging operations, each vulnerable to humidity in different ways.",
    subApplications: ["Spice & Seasoning Drying", "Spice Storage & Warehousing"],
    relatedApplications: [
      "product-drying",
      "mould-mildew-fungus-prevention",
      "moisture-regain-prevention",
    ],
    cta: "Get in touch to discuss drying or storage humidity control for your spice processing facility.",
  },
  {
    slug: "submarine-naval-marine",
    category: "Defence & Marine",
    title: "Submarine, Naval & Marine",
    description:
      "Enclosed marine and naval vessel compartments (weapon systems bays, electronics rooms, ammunition storage and general vessel lay-up) present one of the more demanding humidity control challenges in industrial engineering.",
    subApplications: [
      "Vessel Lay-Up",
      "Onboard Electronics & Control Rooms",
      "Ammunition & Weapons Storage (Marine)",
    ],
    relatedApplications: ["corrosion-rust-control"],
    cta: "Discuss your vessel or marine facility's humidity control challenge with Casilica's design engineers.",
  },
  {
    slug: "tyre-creel-room",
    category: "Manufacturing",
    title: "Tyre & Creel Room",
    description:
      "Tyre manufacturing depends on textile cord (rayon, nylon, polyester) and steel wire maintaining a specific, stable moisture content before they're built into the tyre carcass.",
    subApplications: ["Textile Cord Creel Rooms", "Bead & Belt Wire Storage"],
    relatedApplications: ["moisture-regain-prevention"],
    cta: "Speak with Casilica about creel room or wire storage humidity control for your tyre manufacturing facility.",
  },
  {
    slug: "indoor-swimming-pools",
    category: "Commercial & Hospitality",
    title: "Indoor Swimming Pools",
    description:
      "Indoor pools generate continuous moisture evaporation from the water surface, which, if not managed, condenses on windows, structural steel and HVAC ductwork, leading to corrosion, mould and reduced building lifespan.",
    subApplications: ["Hotel & Club Indoor Pools", "Residential Indoor Pools"],
    relatedApplications: ["condensation-prevention"],
    cta: "Contact Casilica to discuss dehumidification for your indoor pool facility.",
  },
  {
    slug: "leather-garments",
    category: "Manufacturing",
    title: "Leather & Garments",
    description:
      "Leather and finished garments are both organic, moisture-absorbing materials: stored or warehoused in humid conditions, they degrade in ways that are hard to reverse once they've started.",
    subApplications: ["Leather Storage & Packaging", "Garment Storage & Packaging"],
    relatedApplications: ["mould-mildew-fungus-prevention"],
    cta: "Talk to Casilica about warehouse humidity control for leather or garment storage.",
  },
  {
    slug: "power",
    category: "Utilities",
    title: "Power",
    description:
      "Power generation and transmission infrastructure (switchgear rooms, turbine halls, control equipment) depends on staying dry to avoid two related but distinct problems: electrical failure from moisture ingress, and long-term corrosion of stored or idle equipment.",
    subApplications: [
      "Switchgear Room Humidity Control",
      "Turbine Storage",
      "Equipment Preservation in Power Plants",
    ],
    relatedApplications: ["corrosion-rust-control"],
    cta: "Speak with Casilica about humidity control for switchgear rooms or idle equipment storage.",
  },
  {
    slug: "it-data-centres-telecom",
    category: "Technology & Infrastructure",
    title: "IT, Data Centres & Telecom",
    description:
      "Data centres, server rooms and telecom infrastructure sites run dense, high-value electronics continuously, and humidity is one of the quieter threats to their long-term reliability, alongside heat.",
    subApplications: [
      "Data Centres & Server Rooms",
      "Telecom Equipment Shelters & BTS Sites",
      "Unmanned/Remote Infrastructure Sites",
    ],
    callout: {
      title: "A Note on Technology",
      description:
        "Some corrosion-control products in this sector (including Casilica's competitors' offerings) use gas-phase chemical filtration for corrosive gas contamination, a different technology from dehumidification. Casilica's systems address humidity-driven corrosion; for sites with known corrosive gas contamination, a combined approach may be worth discussing.",
    },
    relatedApplications: ["corrosion-rust-control"],
    cta: "Ask us about humidity control for your data centre, server room or telecom site.",
  },
  {
    slug: "electronics-electrical",
    category: "Manufacturing",
    title: "Electronics & Electrical",
    description:
      "Electronics manufacturing (PCB assembly, semiconductor handling, component storage) requires low, stable humidity to protect both the manufacturing process and the finished product from moisture-related defects.",
    subApplications: [
      "PCB Assembly Areas",
      "Semiconductor & Component Assembly",
      "Moisture-Sensitive Component Storage",
      "Corrosion Prevention for Electronic Assemblies",
    ],
    relatedApplications: ["corrosion-rust-control"],
    cta: "Discuss RH requirements for your electronics assembly floor or component storage area.",
  },
];
