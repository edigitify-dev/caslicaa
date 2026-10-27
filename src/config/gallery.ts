export type GalleryCategory = {
  slug: string;
  label: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: string; // must match a GalleryCategory.slug
  featured?: boolean; // featured items appear in the "Highlights" mosaic (first 5 are used)
};

export const galleryCategories: GalleryCategory[] = [
  { slug: "facilities", label: "Facilities" },
  { slug: "products", label: "Products" },
  { slug: "industries", label: "Industries We Serve" },
];

// NOTE: these use images already in your /public folder. Add more entries
// (and more categories above) as you get new photos — nothing else to change.
export const galleryItems: GalleryItem[] = [
  {
    src: "/product/IMG_1156.JPG",
    alt: "Industrial dehumidification assembly bay",
    caption: "Heavy structural fabrication & sheet metal, NCR Plant 1",
    category: "facilities",
    featured: true,
  },
  {
    src: "/product/IMG_1296.JPG",
    alt: "Desiccant rotor and refrigeration testing bay",
    caption: "Rotor integration & psychrometric testing, NCR Plant 2",
    category: "facilities",
    featured: true,
  },
  {
    src: "/new/glass.png",
    alt: "Casilica precision systems assembly floor",
    caption: "Precision systems assembly floor",
    category: "products",
    featured: true,
  },
  {
    src: "/applications/cards/industry-pharmaceutical.png",
    alt: "Pharmaceutical cleanroom",
    caption: "Pharmaceutical cleanrooms",
    category: "industries",
    featured: true,
  },
  {
    src: "/applications/cards/industry-lithium-battery.png",
    alt: "Lithium battery dry room",
    caption: "Lithium battery dry rooms",
    category: "industries",
    featured: true,
  },
  {
    src: "/applications/cards/industry-food-processing.png",
    alt: "Food processing facility",
    caption: "Food processing",
    category: "industries",
  },
  {
    src: "/applications/cards/industry-seed-storage.png",
    alt: "Seed storage warehouse",
    caption: "Seed storage",
    category: "industries",
  },
  {
    src: "/applications/cards/industry-spices.png",
    alt: "Spice processing facility",
    caption: "Spices",
    category: "industries",
  },
  {
    src: "/applications/cards/industry-leather-garments.png",
    alt: "Leather and garments warehouse",
    caption: "Leather & garments",
    category: "industries",
  },
];
