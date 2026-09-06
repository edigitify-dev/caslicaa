export const siteConfig = {
  name: "Casilica",
  description:
    "One of the world's leading manufacturers of industrial Dehumidification, Air Cooling, and Air-Conditioning equipment.",
  about:
    "Casilica offers customized and engineered solutions in the field of Dehumidification Systems for stringent moisture control. Through continuous efforts in R&D, Casilica offers disruptive technologies to save substantial energy.",
  facility:
    "Casilica has a world-class, state of the art facility across two pre-engineered factories in Delhi NCR, India.",
  location: "Delhi NCR, India",
  email: "info@casilica.com",
  phone: "+91 123 456 7890",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "About Us", href: "/about" },
        { label: "Sustainability", href: "/sustainability" },
        { label: "Community and CSR", href: "/csr" },
      ],
    },
    {
      label: "Products",
      href: "/products",
      children: [
        {
          label: "Desiccant Dehumidifier",
          href: "/products#desiccant",
          image: "/products/5 (1).png",
          description: "Ultra-low dew point rotor systems for pharma & dry rooms.",
          children: [
            { label: "Compact Dehumidifier", href: "/products#compact-dehumidifier", image: "/products/5 (1).png", description: "Space-saving desiccant dehumidifier unit." },
            { label: "CRD Series", href: "/products#crd-series", image: "/products/5 (1).png", description: "Continuous regeneration desiccant series." },
            { label: "R98 Series", href: "/products#r98-series", image: "/products/5 (1).png", description: "High-efficiency industrial desiccant unit." },
            { label: "R80 Series", href: "/products#r80-series", image: "/products/5 (1).png", description: "Heavy-duty desiccant moisture control." },
            { label: "Low Dew Point Dehumidifiers", href: "/products#low-dew-point", image: "/products/5 (1).png", description: "Deep drying down to sub-zero dew points." },
          ],
        },
        {
          label: "Refrigerant Dehumidifier – Ceiling & Floor",
          href: "/products#refrigerant",
          image: "/products/1 (1).png",
          description: "Ceiling suspended & floor mounted compressor units.",
        },
        {
          label: "FBD-AirMaXX – AHU for process applications",
          href: "/products#fbd-airmaxx",
          image: "/products/4 (1).png",
          description: "Fluid bed dryer air handling and thermal system.",
        },
        {
          label: "Steam Humidifier",
          href: "/products#steam-humidifier",
          image: "/products/2 (1).png",
          description: "Sterile isothermal steam moisture addition.",
        },
        {
          label: "Ultrasonic Humidifier",
          href: "/products#ultrasonic-humidifier",
          image: "/products/2 (1).png",
          description: "High-precision energy-efficient mist generator.",
        },
        {
          label: "Air Handling Units",
          href: "/products#air-handling-units",
          image: "/products/3 (1).png",
          description: "Custom modular filtration, cooling & airflow AHU.",
        },
        {
          label: "VOC Abatement and Recovery System",
          href: "/products#voc-abatement",
          image: "/products/7.png",
          description: "Capture, treat and recover industrial solvents & VOCs.",
        },
        {
          label: "Desiccant Rotor",
          href: "/products#desiccant-rotor",
          image: "/products/5 (1).png",
          description: "Silica gel honeycomb rotor for maximum adsorption.",
        },
        {
          label: "Plate Type Heat Exchanger – Air to Air",
          href: "/products#heat-exchanger",
          image: "/products/6 (2).png",
          description: "Air-to-air energy recovery heat exchanger plates.",
        },
      ],
    },
    {
      label: "Innovation",
      href: "/innovation",
      children: [
        { label: "R&D", href: "/innovation" },
        { label: "Tools", href: "/tools" },
      ],
    },
    {
      label: "Industries & Applications",
      href: "/industries",
      children: [
        { label: "Food Processing", href: "/industries#food-processing" },
        { label: "Pharmaceutical", href: "/industries#pharmaceutical" },
        { label: "Lithium Battery Dry Rooms", href: "/industries#lithium-battery-dry-rooms" },
        { label: "Automotive", href: "/industries#automotive" },
        { label: "Electronics & Electrical", href: "/industries#electronics-electrical" },
        { label: "IT, Data Centres & Telecom", href: "/industries#it-data-centres-telecom" },
        { label: "Power", href: "/industries#power" },
        { label: "Leather & Garments", href: "/industries#leather-garments" },
        { label: "Aviation & Defence", href: "/industries#aviation-defence" },
        { label: "Fertilizer & Chemicals", href: "/industries#fertilizer-chemicals" },
        { label: "Seed Storage", href: "/industries#seed-storage" },
        { label: "Ice Cream", href: "/industries#ice-cream" },
        { label: "Chocolate", href: "/industries#chocolate" },
        { label: "Spices", href: "/industries#spices" },
        { label: "Submarine, Naval & Marine", href: "/industries#submarine-naval-marine" },
        { label: "Tyre & Creel Room", href: "/industries#tyre-creel-room" },
        { label: "Indoor Swimming Pools", href: "/industries#indoor-swimming-pools" },
      ],
    },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
  productCategories: [
    "Show All",
    "Desiccant",
    "Refrigerant",
    "Humidification",
    "Air Handling",
    "Drying Systems",
    "Energy Recovery",
    "Air Quality",
  ],
  products: [
    {
      title: "Desiccant Dehumidifiers",
      category: "Desiccant",
      description:
        "Rotor-based systems for low dew points, independent of temperature. Includes Compact, CRD Series, R98 Series, R80 Series, and Low Dew Point Dehumidifiers.",
      image: "/products/5 (1).png",
    },
    {
      title: "Refrigerant Dehumidifier – Ceiling Suspended and Floor Mounted",
      category: "Refrigerant",
      description:
        "Compressor-based dehumidification available in ceiling-suspended and floor-mounted configurations for commercial and industrial spaces.",
      image: "/products/1 (1).png",
    },
    {
      title: "FBD-AirMaXX – AHU for Process Applications",
      category: "Drying Systems",
      description:
        "Purpose-built air handling unit for fluid bed dryers, matched airflow and thermal profile for consistent batch drying.",
      image: "/products/4 (1).png",
    },
    {
      title: "Steam Humidifier",
      category: "Humidification",
      description:
        "Isothermal steam humidification providing precise, sterile moisture addition for cleanrooms, labs, and industrial processing.",
      image: "/products/2 (1).png",
    },
    {
      title: "Ultrasonic Humidifier",
      category: "Humidification",
      description:
        "High-efficiency ultrasonic mist generators providing fine, instant relative humidity control with minimal power draw.",
      image: "/products/2 (1).png",
    },
    {
      title: "Air Handling Units",
      category: "Air Handling",
      description:
        "Custom-built AHUs, filtration, cooling, heating and airflow control engineered around your layout.",
      image: "/products/3 (1).png",
    },
    {
      title: "VOC Abatement and Recovery System",
      category: "Air Quality",
      description:
        "Concentrator and recovery systems engineered to capture, treat, and eliminate volatile organic compounds from industrial exhaust air.",
      image: "/products/7.png",
    },
    {
      title: "Desiccant Rotor",
      category: "Desiccant",
      description:
        "Honeycombed silica gel and molecular sieve rotors engineered for maximum moisture adsorption, longevity, and thermal recovery.",
      image: "/products/5 (1).png",
    },
    {
      title: "Plate Type Heat Exchanger – Air to Air",
      category: "Energy Recovery",
      description:
        "Cross-flow and counter-flow air-to-air plate heat exchangers that recover waste heat and reduce HVAC power consumption.",
      image: "/products/6 (2).png",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
