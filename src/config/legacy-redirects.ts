// Verified against the existing casilica.com navigation and public sitemap.
export const legacyRedirects = [
  { source: "/index.html", destination: "/" },
  { source: "/about.html", destination: "/about" },
  { source: "/certification.html", destination: "/certifications" },
  { source: "/gallery.html", destination: "/gallery" },
  { source: "/research.html", destination: "/innovation" },
  { source: "/system_integrators.html", destination: "/contact" },
  { source: "/product.html", destination: "/products" },
  {
    source: "/dehumidifier.html",
    destination: "/products/desiccant-dehumidifiers",
  },
  {
    source: "/air-handling-unit.html",
    destination: "/products/air-handling-units",
  },
  { source: "/fan_coil.html", destination: "/products" },
  {
    source: "/pharmaceuticals.html",
    destination: "/applications/general-pharmaceutical-manufacturing",
  },
  { source: "/turbine.html", destination: "/applications/turbine-storage" },
  {
    source: "/archives-museums-libraries.html",
    destination: "/applications/mould-mildew-fungus-prevention",
  },
  {
    source: "/lithium-battery.html",
    destination:
      "/applications/cell-manufacturing-dry-rooms-ultra-low-dew-point",
  },
  {
    source: "/leather.html",
    destination: "/applications/leather-storage-packaging",
  },
  {
    source: "/welding-electrodes.html",
    destination: "/applications/moisture-regain-prevention",
  },
  {
    source: "/seeds-drying.html",
    destination: "/applications/seed-drying-storage",
  },
  {
    source: "/cold-stores-multi-purpose.html",
    destination: "/applications/ante-rooms-in-cold-storage",
  },
  {
    source: "/cold-stores-meat.html",
    destination: "/applications/meat-poultry-seafood-processing",
  },
  {
    source: "/laboratories.html",
    destination: "/applications/diagnostic-rooms-research-labs",
  },
  {
    source: "/defense.html",
    destination: "/applications/military-arms-ammunition-storage",
  },
  { source: "/chemicals.html", destination: "/applications/product-drying" },
  {
    source: "/switch-gear-rooms.html",
    destination: "/applications/switchgear-room-humidity-control",
  },
  { source: "/healthcare.html", destination: "/industries" },
  { source: "/hospitality.html", destination: "/industries" },
  { source: "/commercial-areas.html", destination: "/industries" },
  {
    source: "/recreational-educational-areas.html",
    destination: "/industries",
  },
  { source: "/contact.html", destination: "/contact" },
  { source: "/sitemap.html", destination: "/sitemap.xml" },
  {
    source: "/cross-flow-hex.html",
    destination: "/products/plate-type-heat-exchanger",
  },
  { source: "/energy-recovery-vent.html", destination: "/products" },
  { source: "/energy-recovery-wheel.html", destination: "/products" },
  {
    source: "/treated-fresh-air-units.html",
    destination: "/products/air-handling-units",
  },
  { source: "/heat-pipe.html", destination: "/products" },
  { source: "/clients.html", destination: "/about" },
  { source: "/news-and-events.html", destination: "/blog" },
  {
    source: "/food.html",
    destination: "/applications/convenience-health-food-processing",
  },
  // Old brochure links lead to the relevant catalogue request form, preserving verification.
  {
    source: "/pdf/CasilcaDehumidifierBrochure.pdf",
    destination: "/products/desiccant-dehumidifiers",
  },
  { source: "/pdf/CASILICAHRWERWTFACF.PDF", destination: "/products" },
] as const;
