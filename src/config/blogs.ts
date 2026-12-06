export type BlogAuthor = {
  name: string;
  role: string;
  avatar?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "Desiccant Technology"
    | "Cleanroom & Pharma"
    | "Energy & Heat Recovery"
    | "Cold Storage"
    | "Battery & EV"
    | "Food Processing";
  readTime: string;
  publishedAt: string;
  updatedAt?: string | Date;
  author: BlogAuthor;
  image: string;
  tags: string[];
  featured?: boolean;
  keyTakeaways: string[];
  tableOfContents: { id: string; title: string }[];
  content: {
    intro: string;
    sections: {
      id: string;
      title: string;
      content: string;
      callout?: string;
      bulletPoints?: string[];
    }[];
    conclusion: string;
  };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "lithium-ion-dry-room-dew-point-engineering",
    title: "Designing Dry Rooms for Li-Ion Battery Cell Production: Why -40°C Dew Point Matters",
    excerpt:
      "A deep dive into desiccant rotor chemistry, positive-pressure air distribution, and thermal energy loops required to maintain sustained -40°C to -50°C dew points in gigafactory cleanrooms.",
    category: "Battery & EV",
    readTime: "7 min read",
    publishedAt: "Sep 04, 2026",
    featured: true,
    author: {
      name: "Dr. Rajesh Sharma",
      role: "Principal Desiccant R&D Specialist",
    },
    image: "/caseStudies/lithium.png",
    tags: ["Lithium Batteries", "Dry Room", "Desiccant Dehumidification", "R80 Rotor", "MOF Chemistry"],
    keyTakeaways: [
      "Lithium metal reacts violently with ambient moisture to form hydrofluoric acid (HF) and hydrogen gas.",
      "Achieving -40°C dew point requires multi-stage desiccant rotor dehumidification with low-energy regeneration loops.",
      "Envelope seal integrity, positive room pressurization, and air lock vestibules are essential to block humidity ingress.",
    ],
    tableOfContents: [
      { id: "moisture-sensitivity", title: "1. Moisture Sensitivity in Cell Winding & Electrolyte Filling" },
      { id: "rotor-chemistry", title: "2. Sorption Rotors: MOF vs. Conventional Silica Gel" },
      { id: "air-distribution", title: "3. Air Distribution & Envelope Pressure Barriers" },
      { id: "heat-recovery", title: "4. Integrating Exhaust Heat Recovery Loops" },
    ],
    content: {
      intro:
        "Lithium-ion battery cell manufacturing is among the most humidity-sensitive industrial processes on earth. During cathode/anode winding, stacking, and electrolyte filling, even minute traces of airborne water vapor can destroy cell chemistry, create lethal hydrofluoric acid (HF) gases, cause thermal runaway risks, and result in 30%+ batch scrap rates. In this technical article, we break down the thermodynamics of holding continuous -40°C to -50°C dew points in dry room production suites.",
      sections: [
        {
          id: "moisture-sensitivity",
          title: "1. Moisture Sensitivity in Cell Winding & Electrolyte Filling",
          content:
            "When atmospheric water vapor reacts with lithium salts (such as LiPF6 in organic carbonate solvents), it hydrolyzes to form hydrofluoric acid (HF). HF corrodes cathode current collectors, breaks down the solid electrolyte interphase (SEI) layer, and shortens battery cycle life dramatically.",
          callout:
            "Critical Standard: International battery manufacturing standards specify that electrolyte filling rooms must operate at less than 0.5% Relative Humidity (equivalent to -40°C dew point or drier).",
          bulletPoints: [
            "HF Gas Formation: Direct reaction between airborne moisture and LiPF6 electrolyte.",
            "Capacity Fading: Moisture degrades transition metal oxide cathode structures.",
            "Thermal Safety Risks: Internal resistance spikes caused by moisture contamination elevate thermal runaway probabilities.",
          ],
        },
        {
          id: "rotor-chemistry",
          title: "2. Sorption Rotors: MOF vs. Conventional Silica Gel",
          content:
            "Standard silica gel rotors struggle to achieve dew points lower than -20°C without requiring excessively high regeneration temperatures (140°C–160°C). Casilica utilizes advanced Metal-Organic Framework (MOF) synthetic desiccant rotor technology (R80 platform). MOF matrices possess ultra-high pore surface area (>3,000 m²/g), enabling deep moisture adsorption while reducing regeneration temperatures down to 80°C–90°C.",
          bulletPoints: [
            "Low-Temperature Reactivation: Operates at 80°C, utilizing waste hot water or low-pressure steam.",
            "Higher Adsorption Isotherm: Retains moisture capacity at extremely low inlet vapor pressures.",
            "Zero Desiccant Carryover: Synthetically bound matrix prevents dust contamination in cleanrooms.",
          ],
        },
        {
          id: "air-distribution",
          title: "3. Air Distribution & Envelope Pressure Barriers",
          content:
            "Dehumidification machinery alone cannot sustain a dry room if the room envelope leaks. Dry room suites require hermetically sealed polyurethane or stainless steel insulated panels, magnetic door gaskets, air locks, and positive differential pressure (+25 to +45 Pa) relative to adjacent corridors.",
        },
        {
          id: "heat-recovery",
          title: "4. Integrating Exhaust Heat Recovery Loops",
          content:
            "Reactivating desiccant rotors continuously consumes significant thermal power. By integrating air-to-air plate heat exchangers and heat pump condensation loops, up to 40% of exhaust heat can be reclaimed, drastically lowering electrical supply requirements for high-capacity gigafactories.",
        },
      ],
      conclusion:
        "Engineered dry rooms are not off-the-shelf HVAC systems — they are precision thermodynamic containment vessels. By combining synthetic MOF desiccant rotors, positive pressure airlocks, and integrated waste heat recovery, battery manufacturers can eliminate scrap rates while slashing long-term power bills.",
    },
  },
  {
    slug: "condensation-prevention-in-cold-chain-warehouses",
    title: "Stopping Condensation & Ice Buildup in Sub-Zero Cold Storage Ante-Rooms",
    excerpt:
      "Learn how ambient air dew point suppression eliminates wet floors, coil icing, slip hazards, and packaging degradation in cold chain ante-rooms and loading docks.",
    category: "Cold Storage",
    readTime: "5 min read",
    publishedAt: "Aug 28, 2026",
    author: {
      name: "Amitabh Verma",
      role: "Senior HVAC Application Engineer",
    },
    image: "/caseStudies/condensation-prevention.png",
    tags: ["Cold Storage", "Condensation Prevention", "AHU Ductwork", "Ice Buildup", "Logistics"],
    keyTakeaways: [
      "Condensation forms whenever room air dew point rises above surface temperatures of cold doors, pipes, or evaporator coils.",
      "Defrost cycles can consume up to 25% of total refrigeration compressor power.",
      "Desiccant dehumidifiers remove moisture at the ante-room entrance before it ever reaches the cold room.",
    ],
    tableOfContents: [
      { id: "physics-of-condensation", title: "1. The Physics of Moisture Ingress at Cold Room Doorways" },
      { id: "hidden-costs", title: "2. The Hidden Costs of Coil Icing & Defrost Cycles" },
      { id: "desiccant-solution", title: "3. The Ante-Room Dew Point Suppression Strategy" },
    ],
    content: {
      intro:
        "Walk into almost any high-traffic cold storage warehouse or ice cream manufacturing plant in India, and you will notice moisture dripping from ante-room doorways, fog in the air, and ice buildup coating cooling coils. Trying to fix this by insulating walls or wiping floors is fighting symptoms instead of the root thermodynamic cause.",
      sections: [
        {
          id: "physics-of-condensation",
          title: "1. The Physics of Moisture Ingress at Cold Room Doorways",
          content:
            "Whenever a loading dock or ante-room door opens, warm humid ambient air (e.g. 30°C, 70% RH, dew point 24°C) mixes with cold room air (-20°C). The warm air drops rapidly in temperature, passing below its dew point almost instantaneously. Moisture condenses on structural steel, cold floors, overhead ductwork, and stored pallets.",
        },
        {
          id: "hidden-costs",
          title: "2. The Hidden Costs of Coil Icing & Defrost Cycles",
          content:
            "When moist air passes over evaporator coils operating at sub-zero temperatures, it turns directly into frost and ice. As ice layers thicken, thermal resistance increases exponentially, forcing compressors to run longer and consume more electricity. Frequent electric or hot-gas defrost cycles add even more heat to the space that must be re-cooled.",
          bulletPoints: [
            "Compressor Strain: 1mm of ice on cooling coils reduces heat transfer efficiency by 15%.",
            "Safety Hazards: Slippery ice patches on loading dock floors lead to forklift accidents.",
            "Carton Collapse: Water droplets soften cardboard packaging, causing stack collapse.",
          ],
        },
        {
          id: "desiccant-solution",
          title: "3. The Ante-Room Dew Point Suppression Strategy",
          content:
            "The most effective solution is installing a low-temperature desiccant dehumidifier dedicated to the ante-room or air lock. By holding the ante-room dew point below the temperature of the cold room surfaces (e.g., maintaining ante-room dew point at -5°C to -10°C), air entering the cold room contains virtually zero condensable water vapor.",
        },
      ],
      conclusion:
        "Controlling ambient dew point in cold storage ante-rooms eliminates ice buildup at the source. This protects workers from slip hazards, keeps cardboard cartons dry, and reduces compressor electrical bills noticeably.",
    },
  },
  {
    slug: "preventing-corrosion-in-electrical-switchgear-and-marine-vaults",
    title: "Rust Prevention in Coastal Facilities: Maintaining <40% RH in Critical Vaults",
    excerpt:
      "Discover how ambient relative humidity control stops electrochemical oxidation of switchgear panels, automotive components, and naval submarine compartments.",
    category: "Desiccant Technology",
    readTime: "6 min read",
    publishedAt: "Aug 19, 2026",
    author: {
      name: "Suresh Menon",
      role: "Industrial Protection Specialist",
    },
    image: "/home/corrosion-prevention.png",
    tags: ["Corrosion Control", "Rust Prevention", "Switchgear", "Marine Vaults", "RH Control"],
    keyTakeaways: [
      "Electrochemical oxidation of steel and copper accelerates exponentially when RH exceeds 50%.",
      "Dehumidification is vastly more economical than anti-corrosion chemical coatings for long-term storage.",
      "Desiccant systems maintain low RH year-round regardless of outdoor coastal humidity spikes.",
    ],
    tableOfContents: [
      { id: "corrosion-threshold", title: "1. The Critical Relative Humidity Corrosion Threshold" },
      { id: "switchgear-risk", title: "2. Electrical Flashovers & Busbar Oxidation in Switchgear" },
      { id: "desiccant-vs-coating", title: "3. Desiccant Dehumidification vs. Oil/Grease Coating" },
    ],
    content: {
      intro:
        "In coastal industrial belts across India, airborne salt fog and high humidity combine to create severe corrosion risks. Metal components, electrical switchgear, precision bearings, and marine compartments undergo rapid oxidation if relative humidity is left uncontrolled. Holding RH continuously below 40% stops atmospheric corrosion dead in its tracks.",
      sections: [
        {
          id: "corrosion-threshold",
          title: "1. The Critical Relative Humidity Corrosion Threshold",
          content:
            "Corrosion is an electrochemical process requiring a thin film of liquid water on the metal surface. At relative humidity levels below 40%, the moisture film on steel or iron is less than 10 molecular layers thick — insufficient to support electrolytic electron transfer. Above 50% RH, corrosion rates jump five-fold, and above 70% RH, metal degrades within weeks.",
        },
        {
          id: "switchgear-risk",
          title: "2. Electrical Flashovers & Busbar Oxidation in Switchgear",
          content:
            "High humidity inside power substation control rooms causes moisture condensation on copper busbars, circuit breaker contacts, and relay contacts. Microscopic moisture droplets lead to tracking, insulation breakdown, flashovers, and unexpected power outages.",
          bulletPoints: [
            "Copper Carbonation: Formation of green copper carbonate deposits increasing contact resistance.",
            "Dielectric Breakdown: Reduced insulation resistance across ceramic and epoxy insulators.",
            "Equipment Lifespan: Doubling the operating life of sensitive relay panels by maintaining 35% RH.",
          ],
        },
        {
          id: "desiccant-vs-coating",
          title: "3. Desiccant Dehumidification vs. Oil/Grease Coating",
          content:
            "Coating stored automotive parts or defense equipment in anti-rust oils requires costly, hazardous de-greasing before final assembly. Dehumidifying the warehouse space to 35% RH keeps parts dry and ready for instant assembly without any chemical cleaning steps.",
        },
      ],
      conclusion:
        "Maintaining a dry climate (<40% RH) inside storage vaults and electrical control rooms is the ultimate preventive maintenance strategy against rust, flashovers, and asset degradation.",
    },
  },
  {
    slug: "pharmaceutical-cleanroom-rh-control-and-cgmp-compliance",
    title: "Humidity Control in Tablet Press Rooms & Fluid Bed Dryers: cGMP Best Practices",
    excerpt:
      "A technical guide to avoiding punch sticking, powder clumping, active drug degradation, and FDA audit citations in oral solid dosage (OSD) facilities.",
    category: "Cleanroom & Pharma",
    readTime: "8 min read",
    publishedAt: "Aug 12, 2026",
    author: {
      name: "Dr. Rajesh Sharma",
      role: "Principal Desiccant R&D Specialist",
    },
    image: "/home/moisture-regain.png",
    tags: ["Pharma Cleanroom", "Tablet Press", "cGMP", "Fluid Bed Dryer", "FBD-AirMax"],
    keyTakeaways: [
      "Hygroscopic active pharmaceutical ingredients (APIs) absorb moisture rapidly during milling and tableting.",
      "High humidity during tablet compression causes capping, picking, and punch face sticking.",
      "Dedicated desiccant air handling units deliver constant dew point air to fluid bed dryers (FBD).",
    ],
    tableOfContents: [
      { id: "hygroscopic-apis", title: "1. The Impact of Moisture on Hygroscopic Powders" },
      { id: "tablet-defects", title: "2. Solving Punch Sticking & Tablet Capping" },
      { id: "fbd-airmaxx", title: "3. Fluid Bed Dryer Inlet Air Conditioning (FBD-AirMax)" },
    ],
    content: {
      intro:
        "Oral Solid Dosage (OSD) pharmaceutical manufacturing demands strict relative humidity control. When raw powders, active pharmaceutical ingredients (APIs), and excipients absorb moisture from cleanroom air, batch uniformity drops, tablet compression lines jam, and drug dissolution profiles change.",
      sections: [
        {
          id: "hygroscopic-apis",
          title: "1. The Impact of Moisture on Hygroscopic Powders",
          content:
            "Active drugs such as clavulanate potassium, cephalosporins, and effervescent formulations are extremely hygroscopic. Exposure to ambient air with >40% RH causes moisture regain, powder agglomeration in hoppers, and altered chemical potency.",
        },
        {
          id: "tablet-defects",
          title: "2. Solving Punch Sticking & Tablet Capping",
          content:
            "During high-speed tablet compression, friction and pressure generate localized heat. If relative humidity is high, moisture dissolves surface binder compounds, causing tablet powder to stick to punch faces (picking) or split into layers (capping).",
        },
        {
          id: "fbd-airmaxx",
          title: "3. Fluid Bed Dryer Inlet Air Conditioning (FBD-AirMax)",
          content:
            "Fluid bed drying (FBD) relies on passing dry heated air through wet granules. During monsoon seasons, outdoor humidity spikes increase moisture content in inlet air, extending drying cycle times by up to 50%. Installing a Casilica FBD-AirMax unit conditions inlet air to a constant moisture content year-round, cutting drying cycle times and guaranteeing batch-to-batch consistency.",
          bulletPoints: [
            "Constant Moisture Content: Inlet air moisture fixed at 6.0 g/kg regardless of monsoon weather.",
            "Energy Optimization: Prevents over-drying granules and conserves steam heating energy.",
            "cGMP Compliance: Full qualification documentation (IQ/OQ/PQ) and 21 CFR Part 11 compliant data logging.",
          ],
        },
      ],
      conclusion:
        "Custom desiccant dehumidification and inlet air conditioning systems ensure pharmaceutical plants maintain 100% cGMP compliance, eliminate tablet punch sticking, and achieve predictable batch drying times.",
    },
  },
  {
    slug: "optimizing-energy-efficiency-in-industrial-dehumidification",
    title: "Cutting Thermal Energy Use by 40% in Industrial Dehumidification Systems",
    excerpt:
      "Explore air-to-air heat exchangers, thyristor reactivation power control, and heat pump integration for low-carbon moisture control.",
    category: "Energy & Heat Recovery",
    readTime: "6 min read",
    publishedAt: "Aug 05, 2026",
    author: {
      name: "Vikramaditya Roy",
      role: "Thermal Systems & Energy Director",
    },
    image: "/caseStudies/glass.png",
    tags: ["Energy Efficiency", "Heat Recovery", "Thyristor Control", "Desiccant Rotor", "Sustainability"],
    keyTakeaways: [
      "Reactivation heating accounts for over 75% of total operating power in desiccant dehumidifiers.",
      "Air-to-air plate heat exchangers preheat reactivation inlet air using hot wet exhaust air.",
      "Solid-state thyristor (SCR) controllers modulate heater power dynamically based on actual moisture load.",
    ],
    tableOfContents: [
      { id: "energy-breakdown", title: "1. The Energy Breakdown of Sorption Dehumidification" },
      { id: "heat-exchangers", title: "2. Reclaiming Waste Heat via Air-to-Air Plate Exchangers" },
      { id: "thyristor-modulation", title: "3. Dynamic Power Modulation with Thyristors (SCR)" },
    ],
    content: {
      intro:
        "Industrial desiccant dehumidifiers are powerful tools for moisture control, but historical designs earned a reputation for heavy electrical consumption. With rising energy tariffs and corporate net-zero targets across India, optimizing thermal energy efficiency is paramount. In this article, we outline three engineering strategies that cut operating energy by up to 40%.",
      sections: [
        {
          id: "energy-breakdown",
          title: "1. The Energy Breakdown of Sorption Dehumidification",
          content:
            "In a desiccant dehumidifier, process air gives up moisture to the rotating silica gel or MOF wheel. To continuously release this trapped water vapor, a separate reactivation air stream is heated to 80°C–140°C. Heating this air stream accounts for the vast majority of operational energy.",
        },
        {
          id: "heat-exchangers",
          title: "2. Reclaiming Waste Heat via Air-to-Air Plate Exchangers",
          content:
            "Hot, humid air leaving the desiccant rotor contains significant thermal energy. By passing this exhaust stream through an aluminum air-to-air plate heat exchanger, incoming reactivation air is preheated before reaching the electric or steam coil, reducing heater energy demand by 25%–30%.",
        },
        {
          id: "thyristor-modulation",
          title: "3. Dynamic Power Modulation with Thyristors (SCR)",
          content:
            "Traditional ON/OFF heater controls waste energy by continuously cycling between zero and 100% capacity. Casilica integrates solid-state thyristor (SCR) controllers that modulate heating elements in real time based on return air humidity sensors, supplying only the exact Kilowatts needed.",
          bulletPoints: [
            "Precision Modulation: Stepless 0–100% power throttling matches real-time room moisture load.",
            "Extended Heater Life: Eliminates thermal shock stresses associated with contactor cycling.",
            "Lower Peak KVA Demand: Reduces factory electrical demand charges during partial-load conditions.",
          ],
        },
      ],
      conclusion:
        "Integrating air-to-air heat exchangers, dynamic thyristor modulation, and low-temperature MOF rotor matrices allows industrial facilities to achieve deep humidity control while meeting strict sustainability and energy reduction goals.",
    },
  },
  {
    slug: "controlled-product-drying-in-food-and-agricultural-processing",
    title: "Low-Temperature Dehumidification Drying for Spices, Seeds & Confectionery",
    excerpt:
      "Why heat alone damages food quality, flavor, and color, and how dry-air dehumidification preserves natural essential oils and core crispness.",
    category: "Food Processing",
    readTime: "5 min read",
    publishedAt: "Jul 29, 2026",
    author: {
      name: "Amitabh Verma",
      role: "Senior HVAC Application Engineer",
    },
    image: "/caseStudies/product-drying.png",
    tags: ["Food Processing", "Product Drying", "Spices", "Confectionery", "Dehydration"],
    keyTakeaways: [
      "High-temperature drying causes case hardening, trapping moisture inside food products.",
      "Low-temperature dry air preserves essential oils, natural color, and aromatic volatile compounds.",
      "Desiccant drying cuts batch drying times while reducing thermal energy waste.",
    ],
    tableOfContents: [
      { id: "case-hardening", title: "1. The Science of Moisture Diffusion vs. Case Hardening" },
      { id: "flavor-retention", title: "2. Preserving Essential Oils & Natural Colors" },
      { id: "hygroscopic-storage", title: "3. Protecting Dried Foods During Packaging & Storage" },
    ],
    content: {
      intro:
        "Drying food products — such as spices, agricultural seeds, chocolates, dried fruits, and gelatin capsules — is a delicate balancing act. Relying solely on hot air oven drying often bakes the exterior of the product while leaving internal moisture trapped. Low-temperature desiccant dry-air drying resolves this challenge completely.",
      sections: [
        {
          id: "case-hardening",
          title: "1. The Science of Moisture Diffusion vs. Case Hardening",
          content:
            "When high heat is applied to moisture-laden food products, the outer surface dries too rapidly, forming a hard, impermeable crust (case hardening). Water trapped inside the core cannot escape, leading to internal mold spoilage after packaging. Supplying low dew point air at mild temperatures (30°C–45°C) promotes uniform moisture diffusion from core to surface without crusting.",
        },
        {
          id: "flavor-retention",
          title: "2. Preserving Essential Oils & Natural Colors",
          content:
            "Spices like cardamom, red chili, and ginger contain volatile essential oils that evaporate at high temperatures, degrading flavor profile and market value. Dehumidification drying extracts moisture efficiently while keeping temperatures low enough to preserve 100% of essential aroma oils and vibrant natural colors.",
        },
        {
          id: "hygroscopic-storage",
          title: "3. Protecting Dried Foods During Packaging & Storage",
          content:
            "After drying, hygroscopic products like instant coffee powder, cocoa, and dried spices absorb ambient humidity like a sponge. Maintaining 30% RH in packaging and storage suites prevents product caking, clumping, and flavor degradation prior to retail sealing.",
        },
      ],
      conclusion:
        "Low-temperature desiccant drying is the modern standard for premium food processing. It prevents case hardening, protects delicate essential oils, and ensures long retail shelf life.",
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(currentSlug: string, count = 3): BlogPost[] {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, count);
}
