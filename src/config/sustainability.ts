import {
  Droplets,
  Leaf,
  Recycle,
  Ruler,
  Sun,
  Thermometer,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const sdgGoals = [
  { code: "SDG 7", title: "Affordable & Clean Energy" },
  { code: "SDG 9", title: "Industry, Innovation & Infrastructure" },
  { code: "SDG 12", title: "Responsible Consumption & Production" },
  { code: "SDG 13", title: "Climate Action" },
];

export type SustainabilityPractice = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const sustainabilityPractices: SustainabilityPractice[] = [
  {
    number: "01",
    title: "Regeneration efficiency",
    description:
      "Rotor and heater bank sizing tuned to minimise reactivation energy, not just capacity.",
    icon: Thermometer,
  },
  {
    number: "02",
    title: "Right-sizing, not over-sizing",
    description:
      "The selection tool prevents oversized systems that waste power running below their efficient band.",
    icon: Ruler,
  },
  {
    number: "03",
    title: "Heat recovery where it fits",
    description: "Energy recovery options reduce the net load a system needs to condition air.",
    icon: Recycle,
  },
  {
    number: "04",
    title: "Lower carbon footprint by design",
    description:
      "Every kilowatt-hour saved through efficient regeneration and right-sizing is a kilowatt-hour of emissions avoided downstream. Carbon reduction isn't a separate initiative for us, it's what efficient engineering already produces.",
    icon: Leaf,
  },
  {
    number: "05",
    title: "Built to last, built to service",
    description:
      "Documented, serviceable systems stay efficient over their lifetime instead of degrading quietly.",
    icon: Wrench,
  },
  {
    number: "06",
    title: "Solar-powered, green-certified plant",
    description: "Our manufacturing facility runs on solar power and holds green building certification.",
    icon: Sun,
  },
  {
    number: "07",
    title: "Rainwater harvesting",
    description: "Water conservation is built into the plant, not bolted on after the fact.",
    icon: Droplets,
  },
];
