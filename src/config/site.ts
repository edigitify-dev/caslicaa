export const siteConfig = {
  name: "Casilica",
  description:
    "One of the world's leading manufacturers of industrial Dehumidification, Air Cooling, and Air-Conditioning equipment.",
  about:
    "Casilica offers customized and engineered solutions in the field of Dehumidification Systems for stringent moisture control. Through continuous efforts in R&D, Casilica offers disruptive technologies to save substantial energy.",
  facility:
    "Casilica has a world-class, state of the art facility across two pre-engineered factories in Delhi NCR, India.",
  location: "Delhi NCR, India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    {
      label: "Products",
      href: "/products",
      children: [
        { label: "Industries", href: "/industries" },
        { label: "Applications", href: "/#applications" },
        { label: "Tools", href: "#" },
      ],
    },
    { label: "Facility", href: "#facility" },
    {
      label: "Innovation",
      href: "/innovation",
      children: [
        { label: "R&D", href: "/innovation" },
        { label: "Case Studies", href: "#" },
        { label: "Sustainability", href: "#" },
      ],
    },
    { label: "Careers", href: "#" },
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
        "Rotor-based systems for low dew points, independent of temperature, built for pharma, batteries and dry rooms.",
      image: "/products/5 (1).png",
    },
    {
      title: "Refrigerant Dehumidifiers",
      category: "Refrigerant",
      description:
        "Compressor-based dehumidification for moderate RH targets where capital and running cost need to stay lean.",
      image: "/products/1 (1).png",
    },
    {
      title: "Steam & Ultrasonic Humidifiers",
      category: "Humidification",
      description:
        "Precise moisture addition for processes that fail as easily from too little humidity as too much.",
      image: "/products/2 (1).png",
    },
    {
      title: "Air Handling Units (AHUs)",
      category: "Air Handling",
      description:
        "Custom-built AHUs, filtration, cooling, heating and airflow control engineered around your layout.",
      image: "/products/3 (1).png",
    },
    {
      title: "FBD-AirMax",
      category: "Drying Systems",
      description:
        "Purpose-built AHU for fluid bed dryers, matched airflow and thermal profile for consistent batch drying.",
      image: "/products/4 (1).png",
    },
    {
      title: "Heat Exchangers",
      category: "Energy Recovery",
      description:
        "Plate-type and air-to-air heat exchangers that recover waste heat and cut the net energy a system needs to condition air.",
      image: "/products/6 (2).png",
    },
    {
      title: "VOC Abatement Systems",
      category: "Air Quality",
      description:
        "Placeholder, add a description for VOC abatement systems here.",
      image: "/products/7.png",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
