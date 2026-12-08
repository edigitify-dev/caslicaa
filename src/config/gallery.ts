export type GalleryCategory = {
  slug: string;
  label: string;
};

export type GalleryItem = {
  id?: string;
  mediaType?: "image" | "video"; // existing items without a type are images
  src: string;
  alt: string;
  caption: string;
  subtitle?: string; // optional small line under the caption (e.g. "Plant 1")
  category: string; // must match a GalleryCategory.slug
  featured?: boolean; // featured items appear in the "Highlights" mosaic (first 5 are used)
};

export const galleryCategories: GalleryCategory[] = [
  { slug: "facilities", label: "Facilities" },
  { slug: "products", label: "Products" },
  { slug: "industries", label: "Industries We Serve" },
];

// Initial photos used before the first admin save. Manage the saved gallery
// through Admin → Gallery; these defaults also support sites without a database.
export const galleryItems: GalleryItem[] = [
  {
    src: "/product/IMG_1156.png",
    alt: "Industrial dehumidification assembly bay",
    caption: "Heavy structural fabrication & sheet metal, NCR",

    category: "facilities",
    featured: true,
  },
  {
    src: "/product/IMG_1296.png",
    alt: "Desiccant rotor and refrigeration testing bay",
    caption: "Rotor integration & psychrometric testing, NCR",

    category: "facilities",
    featured: true,
  },
  {
    src: "/caseStudies/glass.png",
    alt: "Casilica precision systems assembly floor",
    caption: "Precision systems assembly floor",
    category: "products",
    featured: true,
  },
  {
    src: "/home/industry-pharmaceutical.png",
    alt: "Pharmaceutical cleanroom",
    caption: "Pharmaceutical cleanrooms",
    category: "industries",
    featured: true,
  },
  {
    src: "/home/industry-lithium-battery.png",
    alt: "Lithium battery dry room",
    caption: "Lithium battery dry rooms",
    category: "industries",
    featured: true,
  },
  {
    src: "/home/industry-food-processing.png",
    alt: "Food processing facility",
    caption: "Food processing",
    category: "industries",
  },
  {
    src: "/home/industry-seed-storage.png",
    alt: "Seed storage warehouse",
    caption: "Seed storage",
    category: "industries",
  },
  {
    src: "/home/industry-spices.png",
    alt: "Spice processing facility",
    caption: "Spices",
    category: "industries",
  },
  {
    src: "/home/industry-leather-garments.png",
    alt: "Leather and garments warehouse",
    caption: "Leather & garments",
    category: "industries",
  },
];
