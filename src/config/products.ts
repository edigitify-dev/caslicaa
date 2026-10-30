export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductFeature = {
  title: string;
  description: string;
};

export type ProductGalleryItem = {
  url: string;
  alt: string;
  caption: string;
};

export type ProductDetail = {
  slug: string;
  title: string;
  category: string;
  modelSeries: string;
  dewPointRating: string;
  subtitle: string;
  description: string;
  overview: string;
  mainImage: string;
  gallery: ProductGalleryItem[];
  specifications: ProductSpec[];
  features: ProductFeature[];
  applications: { title: string; href: string; image: string }[];
};

export const detailedProducts: ProductDetail[] = [
  {
    slug: "desiccant-dehumidifiers",
    title: "Desiccant Dehumidifiers",
    category: "Desiccant Technology",
    modelSeries: "CRD & R80 Series",
    dewPointRating: "Down to -40°C to -60°C Dew Point",
    subtitle:
      "Sorption-based deep dehumidification engineered for continuous low-humidity requirements.",
    description:
      "Casilica desiccant dehumidifiers utilize synthetic silica gel and MOF honeycombed rotors to remove airborne moisture independent of ambient air temperature. Designed for pharmaceutical cleanrooms, lithium battery dry rooms, and seed storage.",
    overview:
      "Unlike conventional cooling-based dehumidifiers that freeze at low dew points, Casilica desiccant systems absorb water vapor directly into a rotating ceramic matrix. The moisture is continuously released via a separate reactivation air stream, delivering constant ultra-dry air year-round.",
    mainImage: "/products/5.png",
    gallery: [
      {
        url: "/products/5.png",
        alt: "Casilica Industrial Desiccant Dehumidifier Unit",
        caption: "Industrial Desiccant Dehumidifier — Double-Skin Insulated Unit",
      },
      {
        url: "/product/hero.png",
        alt: "Casilica Desiccant Unit Assembly Line",
        caption:
          "Manufacturing Floor — Assembly of High-CFM Desiccant Chambers",
      },
      {
        url: "/product/IMG_1233.png",
        alt: "Casilica Silica Gel Rotor Fabrication",
        caption:
          "Internal Rotor View — Honeycombed Desiccant Adsorption Matrix",
      },
      {
        url: "/product/IMG_1296.png",
        alt: "Casilica Pre-Dispatch Testing Facility",
        caption:
          "Quality Assurance — Pre-Dispatch Shop Testing at Delhi NCR Facility",
      },
      {
        url: "/caseStudies/lithium.png",
        alt: "Lithium Battery Dry Room Installation",
        caption:
          "Field Installation — Ultra-Low Dew Point System in Dry Room Suite",
      },
    ],
    specifications: [
      { label: "Process Airflow Range", value: "300 CFM to 40,000 CFM" },
      { label: "Achievable Dew Point", value: "Down to -60°C (-76°F)" },
      {
        label: "Rotor Regeneration Temp",
        value: "80°C (MOF) / 140°C (Silica Gel)",
      },
      {
        label: "Casing Construction",
        value: "Double-Skin PUF Panel (30mm/50mm)",
      },
      {
        label: "Control System",
        value: 'PLC with 7" Color Touch HMI & SCR Modulation',
      },
      {
        label: "Air Filtration",
        value: "EU4 Pre-Filter + EU7 Bag + EU13 HEPA (Optional)",
      },
    ],
    features: [
      {
        title: "Synthetic MOF Matrix",
        description:
          "High-capacity sorption matrix lowering regeneration heating requirements to 80°C for up to 40% thermal energy savings.",
      },
      {
        title: "SCR Thyristor Heat Control",
        description:
          "Solid-state SCR power modulation throttles electric heating dynamically based on real-time room moisture load.",
      },
      {
        title: "Double-Skin PUF Insulated Frame",
        description:
          "Thermal-bridge-free extruded aluminum framework filled with high-density polyurethane foam to prevent outer casing condensation.",
      },
      {
        title: "Integrated Heat Recovery",
        description:
          "Air-to-air plate heat exchangers preheat incoming reactivation air using hot wet exhaust, reducing peak electrical load.",
      },
    ],
    applications: [
      {
        title: "Lithium-Ion Battery Dry Rooms",
        href: "/applications/ultra-low-dew-point-drying",
        image: "/caseStudies/lithium.png",
      },
      {
        title: "Pharmaceutical Cleanrooms",
        href: "/applications/moisture-regain-prevention",
        image: "/home/moisture-regain.png",
      },
      {
        title: "Seed Storage & Product Drying",
        href: "/applications/product-drying",
        image: "/caseStudies/product-drying.png",
      },
    ],
  },
  {
    slug: "refrigerant-dehumidifier",
    title: "Refrigerant Dehumidifier – Ceiling & Floor Mounted",
    category: "Refrigerant",
    modelSeries: "CRD-R Series",
    dewPointRating: "+10°C to +15°C Dew Point",
    subtitle:
      "High-efficiency compressor-based dehumidification for commercial, industrial, and aquatic spaces.",
    description:
      "Compressor-driven condensation dehumidifiers engineered in compact ceiling-suspended and heavy-duty floor-mounted configurations for warehouse storage, indoor swimming pools, and control rooms.",
    overview:
      "Refrigerant dehumidifiers pull humid air across an evaporator coil cooled below its dew point. Water vapor condenses into liquid drainage, and dry air is reheated across the condenser coil before returning to the space.",
    mainImage: "/products/1 (1).png",
    gallery: [
      {
        url: "/products/1 (1).png",
        alt: "Casilica Refrigerant Dehumidifier",
        caption:
          "Studio Cutout View — Industrial Ceiling & Floor Refrigerant Unit",
      },
      {
        url: "/product/IMG_1149.png",
        alt: "Casilica Cooling Coil Assembly",
        caption: "Internal Component — AHRI Certified High-Heat-Exchange Coils",
      },
      {
        url: "/product/IMG_1358.png",
        alt: "Casilica Compressor Staging Line",
        caption: "Manufacturing Floor — Sealed Scroll Compressor Installation",
      },
      {
        url: "/caseStudies/condensation-prevention.png",
        alt: "Cold Storage Ante-Room Installation",
        caption:
          "Field Installation — Condensation Control in Cold Logistics ante-room",
      },
    ],
    specifications: [
      {
        label: "Dehumidification Capacity",
        value: "50 Liters/Day to 1,200 Liters/Day",
      },
      { label: "Airflow Handling", value: "500 CFM to 8,000 CFM" },
      { label: "Refrigerant Medium", value: "Eco-Friendly R410A / R407C" },
      { label: "Mounting Type", value: "Ceiling Suspended / Floor Standing" },
      {
        label: "Compressor Brand",
        value: "Copeland / Danfoss Scroll Compressor",
      },
      { label: "Drainage", value: "Automatic Condensate Pump Included" },
    ],
    features: [
      {
        title: "AHRI Certified Coils",
        description:
          "Independently verified copper tube / aluminum fin heat exchangers for maximum condensate extraction efficiency.",
      },
      {
        title: "Dual Mounting Versatility",
        description:
          "Available as slim ceiling-concealed units to save floor space or heavy-duty floor cabinet models.",
      },
      {
        title: "Automatic Hot-Gas Defrost",
        description:
          "Microprocessor defrost cycle prevents evaporator coil icing during low ambient temperature operations.",
      },
      {
        title: "Digital RH Micro-Controller",
        description:
          "Wall-mounted remote digital humidistat with automatic cut-in/cut-out and diagnostic alarm codes.",
      },
    ],
    applications: [
      {
        title: "Cold Storage Ante-Rooms",
        href: "/applications/condensation-prevention",
        image: "/caseStudies/condensation-prevention.png",
      },
      {
        title: "Electrical Control Panel Rooms",
        href: "/applications/corrosion-rust-control",
        image: "/home/corrosion-prevention.png",
      },
      {
        title: "Warehouse Storage",
        href: "/applications/mould-mildew-fungus-prevention",
        image: "/caseStudies/mouldFungus.png",
      },
    ],
  },
  {
    slug: "fbd-airmaxx-ahu-process",
    title: "FBD-AirMaXX – AHU for Process Applications",
    category: "Drying Systems",
    modelSeries: "AirMaXX Process Series",
    dewPointRating: "Custom Process Dew Point Matching",
    subtitle:
      "Purpose-built air handling unit for fluid bed dryers, matched airflow, and thermal profiling.",
    description:
      "Specialized air conditioning system engineered to deliver constant inlet air moisture, temperature, and pressure parameters to pharmaceutical fluid bed dryers (FBD) and fluid bed processors (FBP).",
    overview:
      "Monsoon weather spikes cause wild fluctuations in ambient moisture, extending FBD drying cycle times by up to 50%. The FBD-AirMaXX conditions inlet air to a fixed moisture content (e.g. 6.0 g/kg) year-round, guaranteeing exact drying times and eliminating batch failures.",
    mainImage: "/products/4 (1).png",
    gallery: [
      {
        url: "/products/4 (1).png",
        alt: "FBD-AirMaXX Process AHU",
        caption: "Studio Cutout View — FBD-AirMaXX Process Air Conditioner",
      },
      {
        url: "/product/IMG_1369.png",
        alt: "FBD-AirMaXX Testing Bay",
        caption: "Manufacturing Floor — Staged FBD Air Handling System",
      },
      {
        url: "/product/IMG_1235.png",
        alt: "High-Pressure Blower Assembly",
        caption: "Internal Component — Plug Fan Blower with VFD Speed Control",
      },
      {
        url: "/caseStudies/glass.png",
        alt: "Pharmaceutical Process Installation",
        caption:
          "Cleanroom Installation — Connected to Fluid Bed Dryer Granulation Suite",
      },
    ],
    specifications: [
      { label: "Airflow Capacity", value: "1,000 CFM to 25,000 CFM" },
      {
        label: "Inlet Air Moisture Control",
        value: "Fixed 6.0 g/kg ± 0.5 g/kg",
      },
      {
        label: "Filtration Stages",
        value: "EU4 Pre-Filter + EU7 Intermediate + EU13 HEPA",
      },
      {
        label: "Heating Medium",
        value: "Steam Coil / Hot Water Coil / Electrical",
      },
      {
        label: "cGMP Compliance",
        value: "21 CFR Part 11 Data Logging & DQ/IQ/OQ Protocol",
      },
      {
        label: "Fan Type",
        value: "Direct-Drive EC Plug Fan with Variable Frequency Drive",
      },
    ],
    features: [
      {
        title: "Year-Round Moisture Fix",
        description:
          "Locks FBD inlet air moisture to a single target dew point regardless of monsoon humidity spikes.",
      },
      {
        title: "Up to 35% Faster Batch Cycles",
        description:
          "Eliminates drying bottlenecks caused by humid weather, increasing annual pharmaceutical plant throughput.",
      },
      {
        title: "Full cGMP & 21 CFR Part 11 Ready",
        description:
          "Includes tamper-proof digital sensor logging, alarms, and complete qualification documentation.",
      },
      {
        title: "Aseptically Cleanable Casing",
        description:
          "Stainless steel 316L interior casing option with cored drainage channels for easy CIP sanitation.",
      },
    ],
    applications: [
      {
        title: "Pharmaceutical Tablet Granulation",
        href: "/applications/moisture-regain-prevention",
        image: "/home/moisture-regain.png",
      },
      {
        title: "Chemical & Spice Drying",
        href: "/applications/product-drying",
        image: "/caseStudies/product-drying.png",
      },
    ],
  },
  {
    slug: "steam-humidifier",
    title: "Steam Humidifier",
    category: "Humidification",
    modelSeries: "CSH Isothermal Series",
    dewPointRating: "Sterile Isothermal Steam Moisture Addition",
    subtitle:
      "Sterile, mineral-free isothermal steam humidification for cleanrooms, laboratories, and processing.",
    description:
      "Isothermal steam generators producing pure, boiling-point steam for applications requiring sterile moisture addition without cooling room air or introducing mineral dust.",
    overview:
      "In cleanroom manufacturing, semiconductor fabrication, and hospital operating suites, humidity addition must be completely sterile. Casilica steam humidifiers heat pure water to 100°C, delivering bacteria-free steam directly into AHU ducts or room spaces.",
    mainImage: "/products/2 (1).png",
    gallery: [
      {
        url: "/products/2 (1).png",
        alt: "Casilica Steam Humidifier",
        caption: "Studio Cutout View — Isothermal Steam Generator",
      },
      {
        url: "/product/IMG_1156.png",
        alt: "Steam Injection Cylinder",
        caption:
          "Internal Component — Stainless Steel Boiling Cylinder & Electrodes",
      },
      {
        url: "/product/IMG_1398.png",
        alt: "Casilica Humidification Assembly",
        caption: "Manufacturing Floor — Control Panel & Steam Manifold Wiring",
      },
    ],
    specifications: [
      { label: "Steam Output Rate", value: "3 kg/hr to 120 kg/hr per unit" },
      {
        label: "Water Quality Requirement",
        value: "Potable / RO / Deionized Water",
      },
      {
        label: "Control Resolution",
        value: "Proportional 0–10V / 4–20mA Signal",
      },
      { label: "Cylinder Type", value: "Cleanable Stainless Steel 304" },
      {
        label: "Display & Controls",
        value: "Digital Micro-Controller with Modbus RTU",
      },
      {
        label: "Steam Manifold",
        value: "Multi-Jet Stainless Distribution Pipe",
      },
    ],
    features: [
      {
        title: "100% Sterile Vapor",
        description:
          "Boiling-temperature steam addition ensures absolute zero microbial or bacterial dispersion into the HVAC stream.",
      },
      {
        title: "Zero Mineral Dust",
        description:
          "Isothermal phase-change leaves water minerals behind inside the drainable boiling cylinder.",
      },
      {
        title: "Modbus & BACnet BMS Integration",
        description:
          "Seamlessly connects to building management systems for central humidity monitoring.",
      },
    ],
    applications: [
      {
        title: "Pharma Cleanrooms & Testing Labs",
        href: "/applications/moisture-regain-prevention",
        image: "/home/moisture-regain.png",
      },
    ],
  },
  {
    slug: "ultrasonic-humidifier",
    title: "Ultrasonic Humidifier",
    category: "Humidification",
    modelSeries: "CUH UltraMist Series",
    dewPointRating: "Sub-Micron Cold Water Mist Addition",
    subtitle:
      "High-efficiency ultrasonic mist generators providing fine, instant relative humidity control.",
    description:
      "Energy-efficient ultrasonic humidifiers utilizing piezoelectric transducers to atomize water into ultra-fine 1–5 micron mist particles for textiles, printing, and cold storage.",
    overview:
      "Ultrasonic humidification consumes 90% less electricity than steam humidifiers by using high-frequency sound waves to break water into a cold fog that evaporates instantly into room air.",
    mainImage: "/products/2 (1).png",
    gallery: [
      {
        url: "/products/2 (1).png",
        alt: "Casilica Ultrasonic Humidifier",
        caption: "Studio Cutout View — Ultrasonic Atomizing Humidifier",
      },
      {
        url: "/product/IMG_1190.png",
        alt: "Piezoelectric Transducer Bank",
        caption: "Internal Component — Ceramic Piezoelectric Transducers",
      },
    ],
    specifications: [
      { label: "Humidification Capacity", value: "3 kg/hr to 30 kg/hr" },
      { label: "Droplet Size", value: "1 to 5 Microns (Instant Evaporation)" },
      { label: "Power Draw", value: "90% Lower Power Than Steam Systems" },
      { label: "Water Feed Requirement", value: "RO Water (<10 PPM TDS)" },
      {
        label: "Cabinet Material",
        value: "Corrosion-Proof Stainless Steel 304",
      },
    ],
    features: [
      {
        title: "Ultra-Low Power Draw",
        description:
          "Consumes under 100 Watts per kilogram of moisture added compared to 750W for steam systems.",
      },
      {
        title: "Instant Mist Generation",
        description:
          "Responds within seconds to humidity drops without warm-up delays.",
      },
    ],
    applications: [
      {
        title: "Textile & Yarn Storage Rooms",
        href: "/applications/product-drying",
        image: "/caseStudies/product-drying.png",
      },
    ],
  },
  {
    slug: "air-handling-units",
    title: "Air Handling Units (AHU)",
    category: "Air Handling",
    modelSeries: "CAHU Custom Series",
    dewPointRating: "Custom Modular HVAC & Filtration",
    subtitle:
      "Modular, double-skin air handling units engineered for cleanrooms, industrial plants, and commercial buildings.",
    description:
      "Custom-built modular AHUs featuring double-skin insulated panels, EC plug fans, AHRI certified cooling/heating coils, and multi-tier HEPA filtration.",
    overview:
      "Every facility has unique structural dimensions, airflow static pressure needs, and filtration criteria. Casilica AHUs are modularly engineered from thermal-break aluminum profiles, ensuring zero air leakage and high thermal efficiency.",
    mainImage: "/products/3 (1).png",
    gallery: [
      {
        url: "/products/3 (1).png",
        alt: "Casilica Modular Air Handling Unit",
        caption: "Studio Cutout View — Double-Skin Modular Air Handling Unit",
      },
      {
        url: "/product/hero.png",
        alt: "AHU Casing Construction",
        caption:
          "Manufacturing Floor — Extruded Aluminum Thermal Frame Assembly",
      },
      {
        url: "/product/IMG_1399.png",
        alt: "Internal Blower Section",
        caption: "Internal Component — Direct Drive Backward Curved Plug Fan",
      },
    ],
    specifications: [
      { label: "Airflow Range", value: "1,000 CFM to 60,000 CFM" },
      { label: "Panel Thickness", value: "25mm / 43mm / 50mm PUF Injected" },
      {
        label: "Coil Types",
        value: "Chilled Water / DX / Hot Water / Steam Coils",
      },
      {
        label: "Fan Assembly",
        value: "Direct-Drive EC Plug Fan / V-Belt Centrifugal Fan",
      },
      { label: "Filter Racks", value: "G4 Pre-Filter + F7 Medium + H14 HEPA" },
      { label: "Leakage Class", value: "EN1886 Class L1 Air Tightness" },
    ],
    features: [
      {
        title: "Thermal-Break Extruded Profile",
        description:
          "Prevents condensation sweat on outer cabinet surfaces when handling sub-zero or chilled air.",
      },
      {
        title: "Direct Drive EC Plug Fans",
        description:
          "Provides stepless airflow modulation while eliminating belt wear dust inside cleanroom air streams.",
      },
    ],
    applications: [
      {
        title: "Pharmaceutical Manufacturing",
        href: "/applications/moisture-regain-prevention",
        image: "/home/moisture-regain.png",
      },
      {
        title: "Industrial Manufacturing",
        href: "/applications/corrosion-rust-control",
        image: "/home/corrosion-prevention.png",
      },
    ],
  },
  {
    slug: "voc-abatement-system",
    title: "VOC Abatement and Recovery System",
    category: "Air Quality",
    modelSeries: "CVOC Concentrator Series",
    dewPointRating: "Solvent Capture & Thermal Abatement",
    subtitle:
      "Zeolite rotor concentrators engineered to capture, treat, and recover volatile organic solvents.",
    description:
      "High-efficiency VOC abatement systems utilizing hydrophobic zeolite rotors to concentrate industrial solvent vapors prior to thermal oxidation or recovery.",
    overview:
      "Industrial coating, printing, and chemical plants discharge exhaust air containing volatile organic compounds (VOCs). Casilica VOC abatement systems concentrate high-volume, low-concentration exhaust by 10x to 25x, reducing oxidation fuel bills by up to 90%.",
    mainImage: "/products/7.png",
    gallery: [
      {
        url: "/products/7.png",
        alt: "VOC Abatement System",
        caption: "Studio Cutout View — Industrial VOC Concentrator Unit",
      },
      {
        url: "/product/IMG_1356.png",
        alt: "Zeolite Rotor Assembly",
        caption: "Internal Component — Hydrophobic Zeolite Adsorption Matrix",
      },
    ],
    specifications: [
      { label: "Exhaust Handling Capacity", value: "5,000 CFM to 100,000 CFM" },
      { label: "Concentration Ratio", value: "10:1 to 25:1" },
      { label: "VOC Destruction Efficiency", value: ">98% Removal Efficiency" },
      { label: "Rotor Medium", value: "Hydrophobic Inorganic Zeolite Matrix" },
    ],
    features: [
      {
        title: "Hydrophobic Zeolite Matrix",
        description:
          "Selectively adsorbs organic solvent molecules while repelling water vapor.",
      },
      {
        title: "90% Fuel Savings",
        description:
          "Concentrates dilute exhaust streams so thermal oxidizers run auto-thermally without auxiliary gas fuel.",
      },
    ],
    applications: [
      {
        title: "Automotive Coating & Paint Booths",
        href: "/applications/corrosion-rust-control",
        image: "/home/corrosion-prevention.png",
      },
    ],
  },
  {
    slug: "desiccant-rotor",
    title: "Desiccant Rotor",
    category: "Desiccant",
    modelSeries: "CDR Rotor Series",
    dewPointRating: "High-Adsorption Honeycomb Matrix",
    subtitle:
      "Silica gel and molecular sieve rotors engineered for maximum moisture adsorption and longevity.",
    description:
      "Engineered replacement desiccant rotors featuring active silica gel and MOF honeycombed matrices for industrial dehumidifiers and HVAC energy recovery.",
    overview:
      "The desiccant rotor is the heart of any sorption dehumidification system. Casilica desiccant rotors feature a corrugated ceramic structure coated with synthesized silica gel, providing structural integrity, high moisture capacity, and washable durability.",
    mainImage: "/products/1 (1).png",
    gallery: [
      {
        url: "/products/1 (1).png",
        alt: "Casilica Desiccant Rotor",
        caption: "Studio View — Honeycomb Sorption Rotor Wheel",
      },
      {
        url: "/product/IMG_1233.png",
        alt: "Rotor Flange & Perimeter Seals",
        caption:
          "Internal View — Teflon Perimeter Air Seals and Perimeter Gear Drive",
      },
    ],
    specifications: [
      { label: "Rotor Diameters", value: "200mm to 4,000mm" },
      {
        label: "Desiccant Content",
        value: ">82% Active Synthesized Silica Gel / MOF",
      },
      { label: "Washability", value: "100% Water Washable Matrix" },
      {
        label: "Perimeter Seals",
        value: "Dual Silicon / Teflon Contact Seals",
      },
    ],
    features: [
      {
        title: "100% Washable Ceramic Matrix",
        description:
          "Inorganic synthesized structure can be washed with water or mild detergent without losing active desiccant capacity.",
      },
      {
        title: "Zero Desiccant Migration",
        description:
          "Chemical bonding prevents desiccant dust from blowing into downstream cleanroom ductwork.",
      },
    ],
    applications: [
      {
        title: "Dehumidifier System Retrofits",
        href: "/products/desiccant-dehumidifiers",
        image: "/products/5.png",
      },
    ],
  },
  {
    slug: "plate-type-heat-exchanger",
    title: "Plate Type Heat Exchanger – Air to Air",
    category: "Energy Recovery",
    modelSeries: "CPHE Air-to-Air Series",
    dewPointRating: "Sensible & Latent Energy Recovery",
    subtitle:
      "Cross-flow and counter-flow air-to-air heat exchangers recovering waste energy from HVAC exhaust.",
    description:
      "High-efficiency aluminum plate heat exchangers designed to recover heat or cool energy between HVAC supply and exhaust air streams without cross-contamination.",
    overview:
      "In conditioned buildings and industrial plants, exhausting cool or warm air wastes substantial thermal energy. Casilica air-to-air plate heat exchangers transfer thermal energy across ultra-thin corrugated aluminum plates, slashing chiller and boiler loads.",
    mainImage: "/products/6 (2).png",
    gallery: [
      {
        url: "/products/6 (2).png",
        alt: "Air to Air Plate Heat Exchanger",
        caption:
          "Studio Cutout View — Aluminum Cross-Flow Heat Exchanger Block",
      },
      {
        url: "/product/IMG_1358.png",
        alt: "Exchanger Staging Line",
        caption:
          "Manufacturing Floor — Sealed Plate Edge & Pressure Frame Fabrication",
      },
    ],
    specifications: [
      {
        label: "Thermal Efficiency",
        value: "Up to 82% Sensible Heat Effectiveness",
      },
      {
        label: "Plate Material",
        value: "Epoxy-Coated Aluminum / Stainless Steel 316",
      },
      {
        label: "Air Leakage Rate",
        value: "<0.1% Cross Infiltration at 1000 Pa",
      },
      { label: "Operating Temperature", value: "-40°C to +200°C" },
    ],
    features: [
      {
        title: "Zero Cross-Contamination",
        description:
          "Double-folded plate seams completely isolate supply and exhaust air streams.",
      },
      {
        title: "Epoxy Corrosion Shield",
        description:
          "Available with epoxy-coated plates for acidic, marine, or swimming pool exhaust air.",
      },
    ],
    applications: [
      {
        title: "HVAC Energy Recovery Systems",
        href: "/applications/condensation-prevention",
        image: "/caseStudies/condensation-prevention.png",
      },
    ],
  },
];

export function getDetailedProductBySlug(
  slug: string,
): ProductDetail | undefined {
  return detailedProducts.find((p) => p.slug === slug);
}

export function getProductSlug(title: string): string {
  if (title.includes("Desiccant Dehumidifiers"))
    return "desiccant-dehumidifiers";
  if (title.includes("Refrigerant Dehumidifier"))
    return "refrigerant-dehumidifier";
  if (title.includes("FBD-AirMaXX")) return "fbd-airmaxx-ahu-process";
  if (title.includes("Steam Humidifier")) return "steam-humidifier";
  if (title.includes("Ultrasonic Humidifier")) return "ultrasonic-humidifier";
  if (title.includes("Air Handling Units")) return "air-handling-units";
  if (title.includes("VOC Abatement")) return "voc-abatement-system";
  if (title.includes("Desiccant Rotor")) return "desiccant-rotor";
  if (title.includes("Plate Type Heat Exchanger"))
    return "plate-type-heat-exchanger";
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function getRelatedProducts(
  currentSlug: string,
  count = 3,
): ProductDetail[] {
  return detailedProducts.filter((p) => p.slug !== currentSlug).slice(0, count);
}

