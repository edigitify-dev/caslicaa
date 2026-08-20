export const siteConfig = {
  name: "Casilica",
  description:
    "One of the world's leading manufacturers of industrial Dehumidification, Air Cooling, and Air-Conditioning equipment.",
  about:
    "Casilica offers customized and engineered solutions in the field of Dehumidification Systems for stringent moisture control. Through continuous efforts in R&D, Casilica offers disruptive technologies to save substantial energy.",
  facility:
    "Casilica has a world-class, state-of-the-art facility across two pre-engineered factories in Delhi NCR, India.",
  location: "Delhi NCR, India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Facility", href: "#facility" },
  ],
  products: [
    {
      title: "Dehumidifier",
      description:
        "Engineered dehumidification systems for stringent moisture control.",
      image: "/products/5 (1).png",
    },
    {
      title: "Energy / Heat Recovery Unit",
      description:
        "Comprehensive recovery units designed to maximize energy savings.",
      image: "/products/6 (2).png",
    },
    {
      title: "Heat Recovery Wheel",
      description:
        "Rotary heat exchangers delivering disruptive technologies for energy efficiency.",
      image: "/products/7.png",
      
    },
    {
      title: "Air Handling Unit - Ceiling Suspended",
      description:
        "Space-saving suspended units engineered for high-efficiency air management.",
      image: "/products/2 (1).png",
    },
    {
      title: "Air Handling Unit - Floor Mounted",
      description:
        "Robust floor-mounted units designed for optimal air circulation and climate control.",
      image: "/products/1 (1).png",
    },
    
    {
      title: "Plate Type Heat Exchanger Module",
      description:
        "Advanced modules for efficient heat transfer and energy conservation.",
      image: "/products/3 (1).png",
    },
    {
      title: "Cross Flow Heat Exchanger",
      description:
        "High-performance cross flow systems for superior thermal recovery.",
      image: "/products/4 (1).png",
    },
    
  ],
} as const;

export type SiteConfig = typeof siteConfig;
