import {
  Activity,
  Battery,
  Building2,
  CheckCircle2,
  Factory,
  FlaskConical,
  Leaf,
  Package,
  Server,
  ShieldAlert,
  Snowflake,
  Stethoscope,
  Wheat,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  updatedAt?: string | Date;
  slug: string;
  client: string;
  industry: string;
  category: string;
  icon: LucideIcon;
  image: string;
  title: string;
  summary: string;
  location?: string;
  year?: string;
  challenge: string;
  keyIssues?: string[];
  solution: string;
  solutionDetails?: string[];
  results: string[];
  metrics?: CaseStudyMetric[];
  testimonial?: { quote: string; author: string; role?: string };
  cta: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "li-ion-battery-production",
    client: "Leading Energy Company",
    industry: "Energy & EV · Dry Room",
    category: "Energy & EV",
    icon: Battery,
    image: "/caseStudies/lithium.png",
    title:
      "Lithium-Ion Battery Production: Ultra-Low Dew Point & Humidity Control Solution",
    summary:
      "Advanced desiccant dehumidification maintaining ultra-low humidity levels in dry rooms to prevent component corrosion, extend battery lifespan, and cut scrap rates.",
    location: "India",
    challenge:
      "Lithium-ion battery manufacturing demands precise humidity control. Uncontrolled humidity severely impacts cell quality, causing rapid corrosion of sensitive components, shortened battery lifespan, and costly production delays with high scrap rates.",
    keyIssues: [
      "Rapid corrosion of sensitive battery components due to high humidity",
      "Shortened lifespan and reduced reliability of manufactured battery cells",
      "Frequent production halts and elevated material scrap rates",
    ],
    solution:
      "Casilica deployed an advanced desiccant dehumidification system engineered for dry room environments. Incorporating plate-type heat exchangers for maximum energy recovery, the system continuously holds ultra-low dew points across the battery assembly line.",
    solutionDetails: [
      "Plate-type heat exchangers integrated to cut long-term operating power costs",
      "Continuous ultra-low dew point delivery for critical cell winding and filling zones",
      "Precise digital RH tracking head-on addressing moisture ingress",
    ],
    results: [
      "Significant decrease in defective battery cells due to precise moisture control",
      "Accelerated production cycles with fewer operational halts and higher throughput",
      "Reduced energy consumption and minimized raw material waste",
    ],
    metrics: [
      { label: "Quality Impact", value: "Defect rates slashed" },
      { label: "Energy Efficiency", value: "Plate heat exchange integrated" },
      { label: "Throughput", value: "Faster cycle times" },
    ],
    cta: "Speak with Casilica design engineers about dry room dehumidification for lithium-ion battery manufacturing.",
  },
  {
    slug: "seed-drying-solutions",
    client: "Agricultural Seed Processing Facility",
    industry: "Agriculture · Seed Processing",
    category: "Agriculture",
    icon: Wheat,
    image: "/caseStudies/seed-drying.webp",
    title: "Seed Drying & Storage Moisture Control Solutions",
    summary:
      "Desiccant dehumidifiers protecting seed viability, preventing mold and fungal growth, and maximizing crop germination yields.",
    location: "India",
    challenge:
      "Proper seed drying and storage is vital for agriculture. Excess moisture decreases seed sprouting ability, encourages rapid mold and fungi growth, and leads to compromised crop yields and heavy financial losses for farmers.",
    keyIssues: [
      "Reduced seed germination viability caused by ambient moisture regain",
      "Elevated humidity fostering fungal, rot, and mold spoilage during storage",
      "Lower crop yields resulting from compromised seed quality",
    ],
    solution:
      "Casilica desiccant dehumidifiers extract moisture directly from ambient air using specialized rotor material. The system continuously absorbs moisture and regenerates without high thermal energy costs, keeping seed storage and drying rooms consistently dry.",
    solutionDetails: [
      "Continuous desiccant rotor cycle absorbing water vapor efficiently",
      "Energy-optimized reactivation loop preserving seed viability",
      "Custom airflow distribution tailored to bulk seed drying chambers",
    ],
    results: [
      "Drier seeds resulting in significantly higher sprouting success rates",
      "Substantial decrease in mold rot and storage spoilage",
      "Increased financial returns for farmers and seed processors",
    ],
    metrics: [
      { label: "Germination Rate", value: "Significantly Improved" },
      { label: "Storage Spoilage", value: "Near-Zero Rot Losses" },
      { label: "Yield Impact", value: "Maximized Sprouting Success" },
    ],
    cta: "Contact Casilica to learn more about moisture control for seed drying and agricultural storage.",
  },
  {
    slug: "glass-lamination-dehumidification",
    client: "Multinational Specialty Glass Manufacturer",
    industry: "Manufacturing · Specialty Glass",
    category: "Manufacturing",
    icon: ShieldAlert,
    image: "/caseStudies/glass.png",
    title: "Specialty Glass Lamination Humidity Control & Bonding Optimization",
    summary:
      "Reliable, energy-efficient desiccant dehumidification maintaining low-dew point conditions to prevent PVB interlayer moisture defects and seasonal lamination failure.",
    location: "India",
    challenge:
      "Specialty glass lamination requires precise relative humidity. High humidity during assembly causes PVB film moisture absorption, leading to lamination bubbling, weak bonding, and visual glass defects. Seasonal weather changes severely disrupted production consistency.",
    keyIssues: [
      "Bonding failure and visual glass defects caused by ambient humidity",
      "Seasonal weather fluctuations complicating environmental room control",
      "High energy consumption and frequent maintenance in legacy cooling systems",
    ],
    solution:
      "Casilica engineered custom desiccant dehumidifiers tailored to the facility's lamination rooms, delivering superior moisture removal regardless of ambient outdoor temperature or humidity spikes.",
    solutionDetails: [
      "Year-round desiccant moisture removal maintaining steady low RH",
      "Lower energy consumption lowering overall plant operating expenses",
      "Seamless integration with existing facility HVAC infrastructure",
    ],
    results: [
      "Defect rates drastically reduced and lamination bonding quality enhanced",
      "Consistent year-round production eliminating seasonal weather downtime",
      "Significantly reduced operating energy bills and elevated facility uptime",
    ],
    metrics: [
      { label: "Lamination Quality", value: "Defects Drastically Reduced" },
      { label: "Facility Uptime", value: "100% Seasonal Consistency" },
      { label: "Energy Efficiency", value: "Optimized Operational Power" },
    ],
    cta: "Discuss your specialty glass lamination humidity requirements with Casilica experts.",
  },
  {
    slug: "rajnigandha-tobacco-katha",
    client: "Rajnigandha (DS Group)",
    industry: "Tobacco & Katha Manufacturing",
    category: "Food & Consumer Goods",
    icon: Leaf,
    image: "/caseStudies/rajnigandha.png",
    title:
      "Humidity Control for Rajnigandha's Katha & Tobacco Storage & Processing",
    summary:
      "Site-engineered desiccant dehumidifier system protecting Katha and tobacco products from moisture absorption, aroma loss, and spoilage.",
    location: "India",
    challenge:
      "Rajnigandha, one of India's leading brands for Katha and tobacco, faced severe product spoilage in processing and storage rooms due to elevated ambient humidity. Moisture absorption compromised product texture, lost natural aroma, shortened shelf life, and caused significant financial wastage.",
    keyIssues: [
      "Moisture absorption degrading Katha and tobacco texture and quality",
      "Loss of natural product aroma and shortened shelf life",
      "Elevated material wastage and financial losses in storage rooms",
    ],
    solution:
      "Casilica conducted a detailed site inspection and moisture load calculation, designing and installing a custom industrial desiccant dehumidifier sized precisely for room volume and product sensitivity.",
    solutionDetails: [
      "Comprehensive moisture load calculation based on CFM and air exchange",
      "Precision calibration maintaining relative humidity within strict safe thresholds",
      "Full operational training provided to technical facility staff",
    ],
    results: [
      "Humidity levels consistently controlled across storage and processing zones",
      "Katha and tobacco stopped absorbing moisture, preserving natural aroma",
      "Product shelf life extended and material wastage dropped significantly",
    ],
    metrics: [
      { label: "Product Integrity", value: "Aroma & Texture Preserved" },
      { label: "Spoilage Rate", value: "Dropped Significantly" },
      { label: "Shelf Life", value: "Substantially Extended" },
    ],
    cta: "Talk to Casilica about custom humidity control for tobacco, Katha, or moisture-sensitive consumer goods.",
  },
  {
    slug: "cold-storage-integrity",
    client: "Cold Chain Logistics Facility",
    industry: "Cold Chain · Food & Pharma Storage",
    category: "Cold Storage",
    icon: Snowflake,
    image: "/caseStudies/condensation-prevention.png",
    title: "Sub-Zero Cold Storage Dehumidification & Frost Elimination",
    summary:
      "Casilica low-temperature desiccant dehumidifiers maintaining target RH in cold rooms, eliminating ice formation on cooling coils and reducing refrigeration energy costs.",
    location: "India",
    challenge:
      "Moisture ingress into cold storage facilities leads to heavy frost and ice buildup on evaporator coils, reducing cooling efficiency, increasing compressor energy bills, and causing product degradation in food and pharmaceuticals.",
    keyIssues: [
      "Excessive moisture causing product degradation and shortened shelf life",
      "Heavy ice formation on refrigeration equipment reducing thermal efficiency",
      "Elevated operational energy costs required for continuous cooling and defrosting",
    ],
    solution:
      "Casilica deployed specialized desiccant dehumidifiers capable of extracting airborne moisture efficiently even under sub-zero operating conditions without affecting room temperature.",
    solutionDetails: [
      "Sub-zero desiccant technology extracting moisture before frost formation",
      "Customized airflow ducting preventing moisture entry at loading docks",
      "Reduced defrost cycle frequency for refrigeration compressors",
    ],
    results: [
      "Extended product shelf life with reduced food and pharma spoilage",
      "Noticeable energy savings due to reduced ice buildup on cooling coils",
      "Consistent humidity maintaining product packaging integrity",
    ],
    metrics: [
      { label: "Coil Icing", value: "Completely Prevented" },
      { label: "Refrigeration Bill", value: "Noticeably Reduced" },
      { label: "Product Shelf Life", value: "Substantially Extended" },
    ],
    testimonial: {
      quote:
        "Casilica has transformed our cold storage operations. We've seen a dramatic reduction in spoilage and our energy bills are noticeably lower.",
      author: "Facility Operations Director",
      role: "Cold Chain Logistics",
    },
    cta: "Learn how Casilica desiccant dehumidifiers optimize cold storage facilities.",
  },
  {
    slug: "warehouse-profit-preservation",
    client: "Commercial Logistics Warehouse",
    industry: "Warehousing · Pharma, Food & Consumer Goods",
    category: "Logistics & Warehousing",
    icon: Package,
    image: "/caseStudies/warehouse.png",
    title: "Warehouse Bulk Storage Humidity & Moisture Preservation",
    summary:
      "Large-space desiccant dehumidification preventing inventory spoilage, carton softening, and financial losses across pharmaceutical and food warehouses.",
    location: "India",
    challenge:
      "Excess ambient humidity in large storage warehouses causes mold growth, carton softening, product potency degradation, and customer returns across pharmaceutical, nutraceutical, and packaged food inventories.",
    keyIssues: [
      "Mold and bacterial growth destroying stored goods and packaging",
      "Moisture degrading chemical potency and physical packaging integrity",
      "High financial losses due to inventory returns and material waste",
    ],
    solution:
      "Casilica installed high-capacity industrial desiccant dehumidification units engineered specifically for large open-plan warehouse spaces, continuously stripping excess moisture from ambient air.",
    solutionDetails: [
      "High CFM air volume handling for large warehouse square footage",
      "Automated RH sensors maintaining stable ambient humidity levels",
      "Preservation of product integrity and cardboard carton strength",
    ],
    results: [
      "Significant reduction in product damage and extended inventory shelf life",
      "Maintained product potency and physical packaging integrity",
      "Fewer inventory losses, reduced return costs, and healthier profit margins",
    ],
    metrics: [
      { label: "Inventory Spoilage", value: "Zero Moisture Damage" },
      { label: "Carton Strength", value: "100% Preserved" },
      { label: "Profit Protection", value: "Fewer Return Losses" },
    ],
    cta: "Protect your warehouse inventory from humidity damage with Casilica solutions.",
  },
  {
    slug: "packing-hall-humidity-control",
    client: "Pharma & Nutraceutical Packaging Facility",
    industry: "Packaging · Cleanrooms & Packing Halls",
    category: "Pharmaceutical",
    icon: Building2,
    image: "/caseStudies/packing.png",
    title: "Packing Hall Environmental Control & Packaging Seal Preservation",
    summary:
      "Custom desiccant dehumidification delivering dry air to packing suites, preventing raw material clumping, packaging seal failures, and machinery downtime.",
    location: "India",
    challenge:
      "Moisture in pharmaceutical, nutraceutical, and food packing halls causes raw powder clumping, packaging seal leakage, and machinery surface condensation leading to corrosion and frequent production halts.",
    keyIssues: [
      "Raw material clumping and degradation inside filling hoppers",
      "Weakened blister and pouch packaging seals leading to contamination",
      "Machinery surface condensation causing downtime and equipment corrosion",
    ],
    solution:
      "Casilica installed energy-efficient desiccant dehumidification systems providing precise, positive-pressure dry air distribution throughout high-speed packing halls.",
    solutionDetails: [
      "Customizable humidity setpoints with real-time digital monitoring",
      "Positive pressure dry air barrier protecting packaging fill zones",
      "Energy-optimized desiccant wheel reactivation loop",
    ],
    results: [
      "Substantial decrease in product spoilage and hopper clumping",
      "Stronger foil and pouch packaging seals, extending product shelf life",
      "Minimization of line downtime and maximized packaging throughput",
    ],
    metrics: [
      { label: "Product Spoilage", value: "Substantially Decreased" },
      { label: "Packaging Seals", value: "100% Integrity Maintained" },
      { label: "Line Downtime", value: "Minimised & Optimized" },
    ],
    cta: "Contact Casilica to optimize relative humidity in your packaging hall or cleanroom.",
  },
  {
    slug: "cephalosporin-manufacturing",
    client: "Pharmaceutical API Manufacturer",
    industry: "Pharma · Cephalosporin & Antibiotics",
    category: "Pharmaceutical",
    icon: Activity,
    image: "/caseStudies/cephalosporin-manufacturing.webp",
    title:
      "Cephalosporin Powder Manufacturing Moisture Control & Yield Optimization",
    summary:
      "Targeted desiccant dehumidification holding strict RH parameters during antibiotic synthesis, eliminating powder degradation, machine downtime, and batch rejection.",
    location: "India",
    challenge:
      "Cephalosporin antibiotic manufacturing requires strict environmental humidity control. Uncontrolled humidity causes hygroscopic powder clumping, degrades active ingredients, corrodes sensitive equipment, and increases contamination risks.",
    keyIssues: [
      "Hygroscopic powder clumping reducing drug potency and efficacy",
      "Corrosion of sensitive manufacturing equipment leading to downtime",
      "Elevated microbial contamination risks in humid production suites",
    ],
    solution:
      "Casilica conducted a comprehensive facility assessment, identifying moisture hotspots and designing a custom desiccant dehumidification system maintaining continuous low dew points across production.",
    solutionDetails: [
      "Custom desiccant system tailored to antibiotic synthesis cleanrooms",
      "Precise RH control preventing moisture absorption during powder handling",
      "Stable environment ensuring consistent batch quality and sterility",
    ],
    results: [
      "Product waste due to moisture damage decreased by 40%, boosting yield",
      "Production output increased by 25% due to minimized equipment downtime",
      "Equipment maintenance costs reduced by 30% due to eliminated corrosion",
    ],
    metrics: [
      { label: "Waste Reduction", value: "40% Less Scrap" },
      { label: "Production Output", value: "+25% Output Boost" },
      { label: "Maintenance Savings", value: "30% Lower Costs" },
    ],
    cta: "Discuss antibiotic or API manufacturing humidity control with Casilica.",
  },
  {
    slug: "data-center-corrosion-prevention",
    client: "Mission-Critical Data Center Operator",
    industry: "IT Infrastructure · Server Halls",
    category: "Infrastructure & Technology",
    icon: Server,
    image: "/caseStudies/corrosion.jpg",
    title: "Data Center & Live Server Hall Corrosion Control",
    summary:
      "Desiccant dehumidification preventing micro-corrosion on circuit boards, copper busbars, and server racks while optimizing overall cooling PUE efficiency.",
    location: "India",
    challenge:
      "High humidity inside server halls accelerates micro-corrosion on sensitive electronic components, risks short circuits, and causes premature hardware failures. Traditional AC systems struggle to manage latent loads efficiently.",
    keyIssues: [
      "Accelerated corrosion on copper busbars and server circuit contacts",
      "Short circuit risks and premature IT hardware equipment failure",
      "High energy consumption from traditional cooling systems managing latent load",
    ],
    solution:
      "Casilica deployed specialized desiccant dehumidification systems utilizing a rotating desiccant wheel to absorb moisture directly from supply air without over-cooling server rooms.",
    solutionDetails: [
      "Direct moisture absorption creating a stable, dry server hall environment",
      "Continuous desiccant rotor operation maintaining optimal RH thresholds",
      "Protection against corrosion without energy-heavy over-cooling",
    ],
    results: [
      "Significant reduction in server downtime incidents caused by humidity",
      "Lower overall energy consumption compared to traditional cooling",
      "Extended operating lifespan of mission-critical IT infrastructure",
    ],
    metrics: [
      { label: "Server Outages", value: "Zero Moisture Downtime" },
      { label: "PUE Efficiency", value: "Lower Energy Overhead" },
      { label: "Hardware Lifespan", value: "Substantially Extended" },
    ],
    cta: "Learn how Casilica protects data centers from humidity-driven corrosion.",
  },
  {
    slug: "effervescent-powder-production",
    client: "Pharmaceutical Formulation Plant",
    industry: "Pharma · Effervescent Formulations",
    category: "Pharmaceutical",
    icon: FlaskConical,
    image: "/caseStudies/effervescent.png",
    title: "Effervescent Tablet & Powder Manufacturing RH Control",
    summary:
      "Ultra-low RH desiccant environmental control preventing premature effervescent reaction, tablet press jamming, and regulatory non-compliance.",
    location: "India",
    challenge:
      "Effervescent powders are extremely moisture-sensitive. Ambient room humidity causes premature chemical reactions, powder clumping, press jamming, lost production hours, and potential regulatory non-compliance.",
    keyIssues: [
      "Premature chemical reaction degrading effervescent powder shelf life",
      "Clumping powder jamming high-speed tableting presses and causing downtime",
      "Risk of violating strict pharmaceutical manufacturing GMP standards",
    ],
    solution:
      "Casilica installed specialized low-dew point desiccant dehumidifiers capable of holding ultra-low humidity levels continuously even at ambient room temperatures.",
    solutionDetails: [
      "Ultra-low RH control maintaining dry conditions in blending & tableting",
      "Continuous moisture absorption preventing granule hydration",
      "Fully compliant system supporting stringent GMP audits",
    ],
    results: [
      "Eliminated moisture-induced clumping, ensuring consistent high quality",
      "Fewer machine jams leading to continuous tableting production",
      "Guaranteed regulatory compliance and audit confidence",
    ],
    metrics: [
      { label: "Press Jamming", value: "100% Eliminated" },
      { label: "Product Quality", value: "Consistent High Potency" },
      { label: "GMP Compliance", value: "Full Audit Assurance" },
    ],
    cta: "Contact Casilica for ultra-low humidity solutions in effervescent or hygroscopic production.",
  },
  {
    slug: "ammonium-nitrate-drying",
    client: "Chemical Fertilizer Processing Plant",
    industry: "Chemicals · Fertilizer Manufacturing",
    category: "Chemical Processing",
    icon: Factory,
    image: "/caseStudies/fertilizer-drying.webp",
    title: "Ammonium Nitrate Fertilizer Drying & Caking Prevention",
    summary:
      "High-capacity desiccant dehumidification accelerating prill drying cycles, preventing material caking, and lowering thermal drying energy costs.",
    location: "India",
    challenge:
      "High humidity during ammonium nitrate fertilizer drying causes material caking, clogging processing equipment, slowing production throughput, and increasing drying thermal energy expenses.",
    keyIssues: [
      "Material caking causing flow blockages during processing and bagging",
      "Slower drying cycles reducing overall chemical plant production capacity",
      "High energy consumption required for inefficient thermal drying",
    ],
    solution:
      "Casilica installed heavy-duty desiccant dehumidifiers providing dry air to fluid bed dryers and coolers, creating optimal drying conditions independent of ambient weather.",
    solutionDetails: [
      "Advanced desiccant technology extracting airborne moisture rapidly",
      "Optimized airflow delivering dry air to fluid bed drying chambers",
      "Prevention of prill hydration and caking during transfer",
    ],
    results: [
      "Production throughput increased significantly due to faster drying cycles",
      "Thermal energy consumption lowered due to optimized dry air supply",
      "Consistently higher quality ammonium nitrate prills produced",
    ],
    metrics: [
      { label: "Plant Throughput", value: "Significantly Increased" },
      { label: "Material Caking", value: "Completely Prevented" },
      { label: "Energy Overhead", value: "Lower Thermal Costs" },
    ],
    cta: "Talk to Casilica about precision drying and caking prevention in chemical manufacturing.",
  },
  {
    slug: "tobacco-katha-drying-dsgroup",
    client: "DS Group Consumer Goods Division",
    industry: "Food & Consumer Goods · Drying Lines",
    category: "Food & Consumer Goods",
    icon: Leaf,
    image: "/caseStudies/tobacco.png",
    title: "Tobacco & Katha Process Drying Streamlining (DS Group)",
    summary:
      "Automated desiccant drying platform eliminating moisture variability, manual process bottlenecks, and operational inefficiency in tobacco and Katha processing.",
    location: "India",
    challenge:
      "DS Group faced humidity challenges in tobacco and Katha processing. Weather-dependent manual drying created data silos, process inefficiencies, and inconsistent batch moisture quality.",
    keyIssues: [
      "Inconsistent product moisture leading to variable batch quality",
      "Manual drying tasks consuming time and delaying project timelines",
      "Legacy systems struggling to scale with growing product demand",
    ],
    solution:
      "Casilica provided a custom automated desiccant dehumidification platform consolidating process parameters, automating moisture removal, and scaling to higher volume output.",
    solutionDetails: [
      "Automated desiccant drying platform replacing manual handling",
      "Unified humidity monitoring across processing chambers",
      "Scalable system architecture built for expanded production",
    ],
    results: [
      "Streamlined operations significantly reducing manual effort",
      "Lowered operational expenses and eliminated moisture spoilage",
      "Uniform product quality achieved across every production batch",
    ],
    metrics: [
      { label: "Process Efficiency", value: "Automated & Streamlined" },
      { label: "Batch Uniformity", value: "100% Quality Consistency" },
      { label: "Operational Savings", value: "Lowered Expenses" },
    ],
    cta: "Contact Casilica to automate and streamline industrial drying lines.",
  },
  {
    slug: "diagnostic-kit-manufacturing",
    client: "Medical Diagnostic Kit Manufacturer",
    industry: "Healthcare · Diagnostic Manufacturing",
    category: "Medical & Healthcare",
    icon: Stethoscope,
    image: "/caseStudies/diagnostic.png",
    title: "Medical Diagnostic Kit Manufacturing Environmental Control",
    summary:
      "Continuous low-dew point desiccant dehumidification protecting moisture-sensitive reagents, test strips, and cleanroom assembly suites.",
    location: "India",
    challenge:
      "Diagnostic kit manufacturing demands strict environmental control. Excess humidity degrades sensitive chemical reagents and test strips, causes equipment halts, and risks inaccurate diagnostic kit readings.",
    keyIssues: [
      "Moisture degrading sensitive reagents and diagnostic test strips",
      "Frequent equipment malfunctions and production halts in cleanrooms",
      "Quality control rejections due to unreliable diagnostic test accuracy",
    ],
    solution:
      "Casilica deployed advanced desiccant dehumidifiers delivering continuous moisture extraction, maintaining stable dry conditions across diagnostic kit assembly suites.",
    solutionDetails: [
      "Continuous low-dew point air supply protecting reagent chemistry",
      "Seamless integration into cleanroom HVAC ductwork",
      "Stable environment ensuring accurate test strip manufacturing",
    ],
    results: [
      "Equipment downtime reduced, resulting in smoother production flow",
      "Accuracy and reliability of diagnostic test kits substantially increased",
      "Material scrap and repair expenses significantly decreased",
    ],
    metrics: [
      { label: "Kit Reliability", value: "100% Accuracy Assured" },
      { label: "Cleanroom Downtime", value: "Significantly Reduced" },
      { label: "Material Scrap", value: "Minimised Rejections" },
    ],
    cta: "Discuss diagnostic kit cleanroom dehumidification with Casilica engineers.",
  },
  {
    slug: "hvdc-hall-dehumidification",
    client: "National Power Grid Substation",
    industry: "Energy Infrastructure · HVDC Converter Hall",
    category: "Infrastructure & Energy",
    icon: Zap,
    image: "/caseStudies/grid.png",
    title: "High-Voltage Direct Current (HVDC) Valve Hall Dehumidification",
    summary:
      "Industrial desiccant dehumidifiers preventing insulation breakdown, component corrosion, and flashover failures inside high-voltage converter halls.",
    location: "India",
    challenge:
      "High humidity inside HVDC converter halls threatens high-voltage insulation, accelerates corrosion on sensitive electrical components, causes short circuits, and risks catastrophic power transmission outages.",
    keyIssues: [
      "Accelerated corrosion on sensitive high-voltage electrical components",
      "Risk of electrical flashovers, short circuits, and equipment failure",
      "High maintenance costs and frequent emergency repairs",
    ],
    solution:
      "Casilica installed heavy-duty desiccant dehumidifiers engineered for continuous operation in harsh industrial environments, actively stripping air moisture to hold low RH levels.",
    solutionDetails: [
      "Desiccant technology absorbing moisture directly from hall air",
      "Continuous operation designed for mission-critical power grids",
      "Stable dry environment extending electrical component lifespan",
    ],
    results: [
      "Eliminated flashover risks, ensuring smooth power transmission",
      "Drastically slowed down component corrosion, maximizing uptime",
      "Reduced maintenance costs and extended HVDC hall equipment life",
    ],
    metrics: [
      { label: "Transmission Outages", value: "Zero Flashover Failures" },
      { label: "Grid Uptime", value: "100% Reliable Operation" },
      { label: "Maintenance Savings", value: "Substantially Slashed" },
    ],
    cta: "Learn how Casilica protects HVDC converter halls and electrical substations.",
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

// Older database seeds referenced shared or retired assets. Resolve only those
// known defaults so images uploaded later through the admin panel still win.
const legacyCaseStudyImages: Record<string, string[]> = {
  "li-ion-battery-production": ["/new/lithium.png"],
  "seed-drying-solutions": [
    "/new/product drying.png",
    "/caseStudies/product-drying.png",
  ],
  "glass-lamination-dehumidification": [
    "/new/ChatGPT Image Sep 5, 2026 at 04_32_49 PM.png",
  ],
  "rajnigandha-tobacco-katha": ["/new/moisture.png"],
  "cold-storage-integrity": ["/new/condensation prevention.png"],
  "warehouse-profit-preservation": ["/new/corrosion and rust.png"],
  "packing-hall-humidity-control": ["/new/lithium.png"],
  "cephalosporin-manufacturing": [
    "/new/mould and fungus.png",
    "/caseStudies/mouldFungus.png",
  ],
  "data-center-corrosion-prevention": ["/applications/corrosion.jpg"],
  "effervescent-powder-production": ["/app6.jpeg"],
  "ammonium-nitrate-drying": [
    "/applications/drying.jpg",
    "/caseStudies/drying.jpg",
  ],
  "tobacco-katha-drying-dsgroup": ["/banner/banner1.png"],
  "diagnostic-kit-manufacturing": ["/app7.jpeg"],
  "hvdc-hall-dehumidification": ["/banner/Outdoor_23x8-01-01-01.jpg"],
};

export function resolveCaseStudyImage(slug: string, image: string): string {
  const study = getCaseStudyBySlug(slug);
  if (study && (!image || legacyCaseStudyImages[slug]?.includes(image))) {
    return study.image;
  }
  return image;
}
