import {
  Droplets,
  Microscope,
  Package,
  ShieldAlert,
  Snowflake,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { getApplicationHero } from "./application-hero-images";

export type Application = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  image?: string;
  heroImage?: string;
  heroAlt?: string;
  heroCredit?: { name: string; href: string };
  whyItHappens: string;
  howWeAddressIt: string;
  whereItShowsUp: string[];
  cta: string;
  effectsOfUncontrolledHumidity?: string[];
  causesOfUncontrolledHumidity?: string;
  generalRecommendation?: string;
  recommendedProducts?: {
    title: string;
    href: string;
    image: string;
    description: string;
  }[];
};

export const defaultRecommendedProducts = [
  {
    title: "Desiccant Dehumidifier – CRD & R80 Series",
    href: "/products/desiccant-dehumidifiers",
    image: "/products/5.png",
    description:
      "Ultra-low dew point sorption rotors engineered for pharma, dry rooms & precise RH control.",
  },
  {
    title: "FBD-AirMaXX – AHU for Process Applications",
    href: "/products/fbd-airmaxx-ahu-process",
    image: "/products/4 (1).png",
    description:
      "Purpose-built air handling unit for fluid bed dryers, matched airflow & thermal profiling.",
  },
  {
    title: "Modular Air Handling Units (AHU)",
    href: "/products/air-handling-units",
    image: "/products/3 (1).png",
    description:
      "Custom modular filtration, cooling, heating, and airflow control systems.",
  },
];

export const applications: Application[] = [
  {
    slug: "condensation-prevention",
    category: "Environmental Control",
    title: "Condensation Prevention",
    summary:
      "Protect cold storage, AHU ductwork, and cold rooms from moisture forming below dew points.",
    icon: Droplets,
    image: "/home/condensation-prevention.png",
    heroImage: "/home/condensation-prevention.png",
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
    effectsOfUncontrolledHumidity: [
      "Water dripping on product packaging & storage floors creating safety hazards",
      "Frost buildup on evaporator coils reducing cooling efficiency",
      "Mould and fungal growth on cold room walls and structural steel",
      "Corrosion of structural beams and structural ductwork",
    ],
    causesOfUncontrolledHumidity:
      "Frequent doorway opening between ambient loading docks and cold rooms lets warm humid air rush inside. Air cools rapidly, dropping below its dew point.",
    generalRecommendation:
      "Maintain ambient air dew point at least 3°C to 5°C below the coldest surface temperature in the space.",
    cta: "Ask us to assess where condensation is forming in your facility and why.",
  },
  {
    slug: "corrosion-rust-control",
    category: "Industrial Protection",
    title: "Corrosion Prevention & Rust Control",
    summary:
      "Prevent oxidation in electrical panels, aviation components, and marine compartments.",
    icon: ShieldAlert,
    image: "/home/corrosion-prevention.png",
    heroImage: "/home/corrosion-prevention.png",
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
    effectsOfUncontrolledHumidity: [
      "Rapid rusting of precision machined parts and steel coils",
      "Electrical flashovers and short circuits in switchgear panels",
      "Pitting corrosion on sensitive navigational and aviation instruments",
      "Reduced shelf life of stored military ordnance and metal assemblies",
    ],
    causesOfUncontrolledHumidity:
      "Relative humidity levels exceeding 45%–50% dramatically accelerate electrochemical oxidation on unpainted metal surfaces.",
    generalRecommendation:
      "Maintain relative humidity continuously below 35%–40% RH inside storage vaults and control panel rooms.",
    cta: "Talk to us about corrosion risk in your storage or control room environment.",
  },
  {
    slug: "product-drying",
    category: "Process Drying",
    title: "Product Drying",
    summary:
      "Controlled drying to exact moisture targets for food, pharma, and chemical products.",
    icon: Wind,
    image: "/home/product-drying.png",
    heroImage: "/home/product-drying.png",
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
    effectsOfUncontrolledHumidity: [
      "Extended drying batch cycles and high thermal energy bills",
      "Inconsistent core moisture content leading to batch rejection",
      "Case hardening of food items caused by excessive surface heat",
      "Clumping of active powders during transfer to packaging",
    ],
    causesOfUncontrolledHumidity:
      "Seasonal ambient humidity spikes increase inlet air moisture, reducing the drying air's moisture-carrying capacity.",
    generalRecommendation:
      "Supply dry air at constant dew points (e.g. +5°C to -10°C dew point) independent of outdoor weather.",
    cta: "Ask us about drying consistency and energy use in your process line.",
  },
  {
    slug: "mould-mildew-fungus-prevention",
    category: "Quality Assurance",
    title: "Mould, Mildew & Fungus Prevention",
    summary:
      "Eliminate the moisture needed for fungus to establish in archival and food storage.",
    icon: Microscope,
    image: "/home/mould-fungus.png",
    heroImage: "/home/mould-fungus.png",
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
    effectsOfUncontrolledHumidity: [
      "Fungal spore germination on stored grains, seeds, and spices",
      "Musty odors and permanent discoloration in archival paper & leather",
      "Mycotoxin formation in agricultural products during warehousing",
      "Rejection of export shipments due to fungal infestation",
    ],
    causesOfUncontrolledHumidity:
      "Sustained ambient relative humidity above 60% combined with poor air circulation in warehouse storage bays.",
    generalRecommendation:
      "Maintain relative humidity below 50% RH year-round in organic storage warehouses.",
    cta: "Ask us to assess mould risk in your storage or archival space.",
  },
  {
    slug: "moisture-regain-prevention",
    category: "Product Protection",
    title: "Moisture Regain Prevention",
    summary:
      "Protect hygroscopic materials like cocoa and spices after initial drying.",
    icon: Package,
    image: "/home/moisture-regain.png",
    heroImage: "/home/moisture-regain.png",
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
    effectsOfUncontrolledHumidity: [
      "Product caking and hardening in hopper silos & bagging lines",
      "Loss of flavor, aroma, and crispness in stored food items",
      "Weight variation and sticky product surfaces prior to sealing",
      "Reduced shelf life of packaged dry foods & hygroscopic powders",
    ],
    causesOfUncontrolledHumidity:
      "Dried materials act like sponges when exposed to humid ambient air in post-drying storage areas.",
    generalRecommendation:
      "Hold storage room relative humidity at 30%–35% RH to match the equilibrium moisture content of the dried product.",
    cta: "Talk to us about protecting dried product during storage.",
  },
  {
    slug: "ultra-low-dew-point-drying",
    category: "Battery & High-Tech",
    title: "Ultra-Low Dew Point Drying",
    summary:
      "Sustained −40°C dew points for lithium battery and dry room assembly.",
    icon: Snowflake,
    image: "/home/dew-point.png",
    heroImage: "/home/dew-point.png",
    whyItHappens:
      "Some processes need air drier than standard desiccant dehumidification typically delivers: dew points down in the −35°C to −40°C range, sustained continuously. Lithium-ion cell manufacturing is the clearest example, but the same underlying need shows up anywhere trace moisture directly affects product safety or performance.",
    howWeAddressIt:
      "For this tier of requirement, Casilica draws on the R80 rotor platform (MOF-based, 80°C regeneration) developed in partnership with Seibu Giken DST (Sweden), paired with Casilica's own dry-room envelope, air distribution and controls engineering for the Indian market.",
    whereItShowsUp: [
      "Lithium battery cell manufacturing",
      "Dry room assembly areas",
    ],
    effectsOfUncontrolledHumidity: [
      "Hydrofluoric acid (HF) formation inside lithium cell electrolyte filling rooms",
      "Lithium metal corrosion causing battery internal shorts and thermal runaway risk",
      "Degradation of cathode and anode coating density prior to cell assembly",
      "Complete cell batch rejection due to trace moisture contamination",
    ],
    causesOfUncontrolledHumidity:
      "Ambient moisture ingress through dry-room envelope seams, duct leakage, or personnel door openings.",
    generalRecommendation:
      "Sustain continuous -40°C to -50°C dew point air inside dry rooms with air change rates engineered for positive containment pressure.",
    cta: "Ask us about achieving and sustaining ultra-low dew points at scale.",
  },
];

import { industries, categoryIcons, type Industry } from "./industries";
import { Factory } from "lucide-react";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function getAllSubApplicationSlugs(): string[] {
  const slugs = new Set<string>();
  industries.forEach((ind) => {
    ind.subApplications.forEach((subApp) => {
      slugs.add(slugify(subApp));
    });
  });
  return Array.from(slugs);
}

// Industry cards open their first configured process/facility application.
export function getIndustryApplicationHref(industry: Industry): string {
  const candidates = [
    ...industry.subApplications.map(slugify),
    ...(industry.relatedApplications ?? []),
  ];
  const slug = candidates.find((candidate) => getApplicationBySlug(candidate));
  return `/applications/${slug ?? applications[0].slug}`;
}

const subAppCustomDetails: Record<string, Partial<Application>> = {
  "general-pharmaceutical-manufacturing": {
    title: "General Pharmaceutical Manufacturing",
    category: "Life Sciences",
    summary:
      "Comprehensive relative humidity and moisture control across pharmaceutical synthesis, processing, cleanroom suites, and packaging.",
    heroImage: "/banner/Pharmaceutical Mailer.jpg",
    whyItHappens:
      "Pharmaceutical active ingredients (APIs), excipients, and formulation blends are highly hygroscopic. Exposure to unmanaged humidity causes moisture regain, caking, altered dissolution rates, microbial growth, and loss of chemical potency.",
    howWeAddressIt:
      "Casilica desiccant dehumidifiers provide precise environmental control, supplying ultra-clean dry air to maintain constant relative humidity (RH) down to 10%–35% across cleanrooms, weighing booths, and manufacturing zones.",
    whereItShowsUp: [
      "API Synthesis & Formulation Suites",
      "Granulation & Fluid Bed Processing",
      "Cleanroom Manufacturing Zones",
      "Raw Material Weighing & Sampling Booths",
    ],
    effectsOfUncontrolledHumidity: [
      "API degradation and altered drug dissolution rates",
      "Powder clumping in compression punches and filling funnels",
      "Microbial growth in cleanroom HVAC ducts and walls",
      "Inconsistent batch quality and cGMP compliance failure",
    ],
    causesOfUncontrolledHumidity:
      "Ambient air humidity fluctuations entering processing rooms during fresh air intake, door transitions, or raw material transfer.",
    generalRecommendation:
      "Maintain cleanroom relative humidity at 35% ± 5% RH at 20°C–22°C ambient temperature.",
    cta: "Consult with Casilica design engineers to establish custom RH parameters for your pharmaceutical manufacturing facility.",
  },
  "tablet-coating-compression-packaging": {
    title: "Tablet Coating, Compression & Packaging",
    category: "Life Sciences",
    summary:
      "Precision humidity control for tablet press rooms, aqueous/organic coating pans, and high-speed blister & strip packaging lines.",
    heroImage: "/banner/Pharmaceutical Mailer.jpg",
    whyItHappens:
      "High humidity during tablet compression causes powder sticking to punches, capping, weight variation, and machine downtime. During coating and packaging, excess moisture softens tablet shells and degrades moisture-sensitive drugs inside blister pockets.",
    howWeAddressIt:
      "Casilica supplies dedicated desiccant dehumidification systems connected to coating pan air inlets and packaging suites, delivering continuous dew-point suppression to guarantee crisp tablet finish, zero punch sticking, and extended product shelf life.",
    whereItShowsUp: [
      "Tablet Press & Compression Rooms",
      "Perforated Coating Pans & Spray Towers",
      "Alu-Alu & Blister Packaging Lines",
      "Strip Packaging & Bottle Filling Bays",
    ],
    effectsOfUncontrolledHumidity: [
      "Powder sticking to punches resulting in tablet capping and weight variation",
      "Softened coating layers and sticky tablet surfaces in coating pans",
      "Moisture entrapment inside Alu-Alu and PVC blister pockets",
      "Frequent tablet press cleaning downtime and high scrap rates",
    ],
    causesOfUncontrolledHumidity:
      "Ambient humidity entering compression suites and supply air during humid seasons, reducing drying pan evaporation speed.",
    generalRecommendation:
      "Maintain relative humidity inside compression and packaging suites at 20% to 35% RH at 21°C.",
    cta: "Ask Casilica about targeted RH control for your tablet press and coating pan supply air.",
  },
  "dry-powder-vial-filling": {
    title: "Dry Powder / Vial Filling",
    category: "Life Sciences",
    summary:
      "Ultra-low dew point environmental control for sterile antibiotic powder filling, lyophilized vial handling, and aseptic packaging rooms.",
    heroImage: "/banner/Pharmaceutical Mailer.jpg",
    whyItHappens:
      "Sterile powders like cephalosporins and penicillin absorb ambient moisture rapidly, causing clumping, clogged filling needles, inaccurate dosing weights, and potential sterility compromise.",
    howWeAddressIt:
      "Casilica designs specialized low dew-point AHU systems paired with desiccant rotors to deliver ultra-dry sterile air (down to -20°C dew point) directly over aseptic vial filling lines and isolators.",
    whereItShowsUp: [
      "Sterile Injectable Vial Filling Lines",
      "Cephalosporin & Penicillin Powder Suites",
      "Aseptic Isolator & Blow-Fill-Seal Cabins",
      "Lyophilized Product Transfer Zones",
    ],
    effectsOfUncontrolledHumidity: [
      "Powder clumping and clogged filling augers/dosing nozzles",
      "Inaccurate dosage weights violating pharmacopeia standards",
      "Hydrolytic degradation of delicate antibiotic molecules",
      "Frequent line shutdowns for sterile cleaning and unblocking",
    ],
    causesOfUncontrolledHumidity:
      "Ambient moisture ingress into aseptic fill rooms during personnel entry or fresh air makeup intake.",
    generalRecommendation:
      "Maintain relative humidity below 15%–20% RH (dew point -10°C or lower) inside sterile filling suites.",
    cta: "Speak to Casilica engineers about sterile dry room airflow and low dew-point control for powder filling.",
  },
  "soft-gelatin-capsule-manufacturing": {
    title: "Soft Gelatin Capsule Manufacturing",
    category: "Life Sciences",
    summary:
      "Specialized three-stage humidity management for softgel encapsulation, tumble drying, and tray drying tunnels.",
    heroImage: "/banner/Pharmaceutical Mailer.jpg",
    whyItHappens:
      "Gelatin is hydro-sensitive. High relative humidity prevents gelatin ribbons from sealing properly during encapsulation and causes capsules to clump, turn sticky, or lose structural integrity in drying rooms.",
    howWeAddressIt:
      "Casilica delivers custom multi-stage dehumidification for softgel lines: maintaining 40%–50% RH in encapsulation rooms and 15%–20% RH in drying tunnels to achieve uniform drying cycles without thermal damage.",
    whereItShowsUp: [
      "Softgel Encapsulation Machine Bays",
      "Rotary Tumble Dryers",
      "Softgel Tray Drying Tunnels & Chambers",
      "Softgel Inspection & Bulk Packaging Rooms",
    ],
    effectsOfUncontrolledHumidity: [
      "Gelatin ribbon seam leakage during rotary die encapsulation",
      "Softgel capsule clumping and dimpling in tumble dryers",
      "Excessively long tray drying times (48+ hours down to 14 hours with Casilica)",
      "Softgel distortion, oil leakage, and rejection at inspection",
    ],
    causesOfUncontrolledHumidity:
      "Uncontrolled humidity in drying tunnels prevents water evaporation from wet gelatin shell matrices.",
    generalRecommendation:
      "Maintain 40%–45% RH in encapsulation rooms and 15%–20% RH in tray drying tunnels at 20°C–24°C.",
    cta: "Talk to Casilica about optimizing drying tunnel airflow and humidity for softgel capsules.",
  },
};

export function getApplicationBySlug(slug: string): Application | undefined {
  // 1. Check primary applications
  const rootApp = applications.find((app) => app.slug === slug);
  if (rootApp) {
    return {
      ...rootApp,
      ...getApplicationHero(rootApp.slug),
      recommendedProducts:
        rootApp.recommendedProducts || defaultRecommendedProducts,
    };
  }

  // 2. Check custom sub-application overrides
  if (subAppCustomDetails[slug]) {
    const custom = subAppCustomDetails[slug];
    const resolvedTitle =
      custom.title ||
      slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    return {
      slug,
      category: custom.category || "Life Sciences",
      title: resolvedTitle,
      summary:
        custom.summary ||
        `Targeted humidity and moisture control for ${resolvedTitle}.`,
      icon: custom.icon || Factory,
      heroImage: custom.heroImage || "/banner/banner1.png",
      ...getApplicationHero(slug, "pharmaceutical"),
      whyItHappens:
        custom.whyItHappens ||
        `Moisture ingress and ambient RH fluctuations in this process lead to product degradation, quality loss, and operational downtime.`,
      howWeAddressIt:
        custom.howWeAddressIt ||
        `Casilica desiccant dehumidification systems maintain precise environmental parameters, delivering continuous low-dew point dry air to protect product integrity.`,
      whereItShowsUp: custom.whereItShowsUp || [
        "Process lines",
        "Packaging suites",
        "Storage areas",
      ],
      effectsOfUncontrolledHumidity: custom.effectsOfUncontrolledHumidity || [
        `Moisture absorption causing product softening, clumping, or degradation`,
        `Surface condensation leading to hygiene risk or equipment corrosion`,
        `Inconsistent drying times and high batch rejection rates`,
        `Reduced product shelf life and marketability loss`,
      ],
      causesOfUncontrolledHumidity:
        custom.causesOfUncontrolledHumidity ||
        `Surrounding humid air entering during cooling, storage, transfer, or fresh air intake.`,
      generalRecommendation:
        custom.generalRecommendation ||
        `Maintain relative humidity at 30% to 35% RH at ambient temperature inside process and storage areas.`,
      cta:
        custom.cta ||
        "Speak to a Casilica design engineer about RH specifications for your facility.",
      recommendedProducts:
        custom.recommendedProducts || defaultRecommendedProducts,
    };
  }

  // 3. Dynamically resolve from industries list
  for (const ind of industries) {
    for (const subApp of ind.subApplications) {
      if (slugify(subApp) === slug) {
        const IconComp = categoryIcons[ind.category] || Factory;
        return {
          slug,
          category: `${ind.title} (${ind.category})`,
          title: subApp,
          summary: `High-precision moisture and relative humidity (RH) control for ${subApp} in ${ind.title} applications.`,
          icon: IconComp,
          heroImage: "/banner/banner1.png",
          ...getApplicationHero(slug, ind.slug),
          whyItHappens: `In ${ind.title} operations, ${subApp} is highly sensitive to relative humidity. Moisture ingress, ambient RH spikes, and surface condensation can cause product degradation, clumping, corrosion, or process failure.`,
          howWeAddressIt: `Casilica engineered desiccant dehumidifiers and environmental control units deliver continuous dry air to maintain targeted RH tolerances for ${subApp}, optimizing product quality and throughput.`,
          whereItShowsUp: [
            `${ind.title} manufacturing suites`,
            `${subApp} process zones`,
            "Cleanrooms & climate-controlled enclosures",
            "Raw material storage & packaging bays",
          ],
          effectsOfUncontrolledHumidity: [
            `Moisture absorption causing texture loss, clumping, or degradation`,
            `Surface condensation on cold pipes or equipment surfaces`,
            `Elevated batch drying times and increased power consumption`,
            `Shorter product shelf life and higher scrap rates`,
          ],
          causesOfUncontrolledHumidity: `Exposure to ambient humid air during production, transfer, cooling, or warehousing.`,
          generalRecommendation: `Maintain relative humidity between 30% and 35% RH at ambient room temperatures.`,
          cta:
            ind.cta ||
            `Contact Casilica engineers to discuss RH parameters for ${subApp}.`,
          recommendedProducts: defaultRecommendedProducts,
        };
      }
    }
  }

  return undefined;
}
