import photos from "./application-hero-photos.json";

type PhotoKey = keyof typeof photos;

const applicationPhotos: Record<string, PhotoKey> = {
  "condensation-prevention": "condensation",
  "corrosion-rust-control": "corrosion",
  "product-drying": "product-drying",
  "mould-mildew-fungus-prevention": "grain-storage",
  "moisture-regain-prevention": "spices",
  "ultra-low-dew-point-drying": "battery",
  "general-pharmaceutical-manufacturing": "pharmaceutical",
  "tablet-coating-compression-packaging": "tablets",
  "dry-powder-vial-filling": "vial-filling",
  "soft-gelatin-capsule-manufacturing": "capsules",
  "penicillin-packaging": "tablets",
  "gelatin-drying": "capsules",
  "coffee-manufacturing": "coffee",
  "tea-withering-rolling-drying": "tea",
  "honey-uncured-drying": "honey",
  "mushroom-drying": "mushrooms",
  "cheese-processing-facilities": "cheese",
  "meat-poultry-seafood-processing": "seafood",
  "supermarkets-retail-cold-chain": "cold-storage",
  "biscuit-cookies-storage-processing": "bakery",
  "cocoa-raw-material-storage": "chocolate",
  "control-room-corrosion-prevention": "power",
};

const industryPhotos: Record<string, PhotoKey> = {
  pharmaceutical: "pharmaceutical",
  "lithium-battery-dry-rooms": "battery",
  automotive: "automotive",
  "aviation-defence": "aviation",
  "fertilizer-chemicals": "chemical",
  "food-processing": "product-drying",
  "seed-storage": "grain-storage",
  "ice-cream": "cold-storage",
  chocolate: "chocolate",
  spices: "spices",
  "submarine-naval-marine": "marine",
  "tyre-creel-room": "textile",
  "indoor-swimming-pools": "swimming-pool",
  "leather-garments": "garments",
  power: "power",
  "it-data-centres-telecom": "data-centre",
  "electronics-electrical": "electronics",
};

/** Specific process imagery takes priority over its industry's photograph. */
export function getApplicationHero(slug: string, industrySlug?: string) {
  const key = applicationPhotos[slug] ?? industryPhotos[industrySlug ?? ""];
  if (!key) return {};
  const photo = photos[key];
  return {
    heroImage: photo.src,
    heroAlt: photo.alt,
    heroCredit: { name: photo.photographer, href: photo.source },
  };
}
