import {
  Droplets,
  Microscope,
  Package,
  ShieldAlert,
  Snowflake,
  Wind,
  type LucideIcon,
} from "lucide-react";

export type Application = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  image?: string;
  whyItHappens: string;
  howWeAddressIt: string;
  whereItShowsUp: string[];
  cta: string;
};

export const applications: Application[] = [
  {
    slug: "condensation-prevention",
    category: "",
    title: "Condensation Prevention",
    summary:
      "Protect cold storage, AHU ductwork, and cold rooms from moisture forming below dew points.",
    icon: Droplets,
    image: "/app2.jpeg",
    whyItHappens:
      "Condensation forms when warm, moist air contacts a surface below its dew point: cold pipes, chilled product, ante-room doorways, AHU ductwork. Left unmanaged, it leads to dripping, slip hazards, mould growth and product spoilage in cold-chain environments.",
    howWeAddressIt:
      "Casilica addresses this by controlling the dew point of the ambient air itself, so it stays below the temperature of the coldest surface in the space, rather than trying to insulate every cold surface individually.",
    whereItShowsUp: [
      "Cold storage ante-rooms",
      "Ice cream manufacturing",
      "Indoor swimming pools",
      "Pharmaceutical cold rooms",
    ],
    cta: "Ask us to assess where condensation is forming in your facility and why.",
  },
  {
    slug: "corrosion-rust-control",
    category: "",
    title: "Corrosion Prevention & Rust Control",
    summary:
      "Prevent oxidation in electrical panels, aviation components, and marine compartments.",
    icon: ShieldAlert,
    image: "/app4.jpeg",
    whyItHappens:
      "Moisture in the air accelerates oxidation of exposed metal: machinery, electrical panels, stored components, structural steel. In enclosed or poorly ventilated spaces this can progress quickly, especially in coastal or high-humidity regions of India.",
    howWeAddressIt:
      "Casilica designs dehumidification to hold ambient RH below the threshold where corrosion accelerates, sized to the specific enclosure, from a switchgear room to a confined marine compartment.",
    whereItShowsUp: [
      "Automotive parts storage",
      "Electrical panel rooms",
      "Submarine & marine compartments",
      "Aviation component storage",
    ],
    cta: "Talk to us about corrosion risk in your storage or control room environment.",
  },
  {
    slug: "product-drying",
    category: "",
    title: "Product Drying",
    summary:
      "Controlled drying to exact moisture targets for food, pharma, and chemical products.",
    icon: Wind,
    image: "/app3.jpeg",
    whyItHappens:
      "Many products (food, pharmaceutical, chemical, industrial) require controlled drying to a target moisture content, not just heat. Over-drying wastes energy and can damage the product; under-drying leaves it vulnerable to microbial growth or degradation in storage.",
    howWeAddressIt:
      "Casilica's FBD-AirMax systems and desiccant dehumidifiers work alongside existing drying processes to hold the inlet air moisture content at the level the process actually needs, improving consistency and reducing energy waste from over-drying.",
    whereItShowsUp: [
      "Spices",
      "Seed storage",
      "Food processing",
      "Chocolate & confectionery",
    ],
    cta: "Ask us about drying consistency and energy use in your process line.",
  },
  {
    slug: "mould-mildew-fungus-prevention",
    category: "",
    title: "Mould, Mildew & Fungus Prevention",
    summary:
      "Eliminate the moisture needed for fungus to establish in archival and food storage.",
    icon: Microscope,
    image: "/app5.jpeg",
    whyItHappens:
      "Mould and fungus need moisture to establish. Once RH stays above roughly 65–70% for sustained periods, especially with organic material present, growth can start within days.",
    howWeAddressIt:
      "Casilica designs systems to hold ambient RH comfortably below the threshold where mould risk becomes significant, sized to the room volume and typical moisture load rather than a generic assumption.",
    whereItShowsUp: [
      "Seed storage",
      "Spice storage",
      "Food processing",
      "Archival & document storage",
    ],
    cta: "Ask us to assess mould risk in your storage or archival space.",
  },
  {
    slug: "moisture-regain-prevention",
    category: "",
    title: "Moisture Regain Prevention",
    summary:
      "Protect hygroscopic materials like cocoa and spices after initial drying.",
    icon: Package,
    image: "/app6.jpeg",
    whyItHappens:
      "Hygroscopic materials (cocoa, sugar, spices, tobacco, textiles, seeds) reabsorb moisture from the air even after drying, if stored in uncontrolled conditions. This causes caking, clumping, texture change and reduced shelf life.",
    howWeAddressIt:
      "Casilica designs storage-area dehumidification that holds RH low enough to prevent reabsorption, protecting the investment already made in the drying process.",
    whereItShowsUp: [
      "Chocolate",
      "Spices",
      "Seed storage",
      "Fertilizer bagging",
      "Tyre cord & wire storage",
    ],
    cta: "Talk to us about protecting dried product during storage.",
  },
  {
    slug: "ultra-low-dew-point-drying",
    category: "",
    title: "Ultra-Low Dew Point Drying",
    summary:
      "Sustained −40°C dew points for lithium battery and dry room assembly.",
    icon: Snowflake,
    image: "/app7.jpeg",
    whyItHappens:
      "Some processes need air drier than standard desiccant dehumidification typically delivers: dew points down in the −35°C to −40°C range, sustained continuously. Lithium-ion cell manufacturing is the clearest example, but the same underlying need shows up anywhere trace moisture directly affects product safety or performance.",
    howWeAddressIt:
      "For this tier of requirement, Casilica draws on the R80 rotor platform (MOF-based, 80°C regeneration) developed in partnership with Seibu Giken DST (Sweden), paired with Casilica's own dry-room envelope, air distribution and controls engineering for the Indian market.",
    whereItShowsUp: ["Lithium battery cell manufacturing", "Dry room assembly areas"],
    cta: "Ask us about achieving and sustaining ultra-low dew points at scale.",
  },
];

export function getApplicationBySlug(slug: string) {
  return applications.find((app) => app.slug === slug);
}
