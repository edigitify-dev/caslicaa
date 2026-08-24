import { Atom, Cpu, Layers, Recycle, RotateCw, Wind, type LucideIcon } from "lucide-react";

export type InnovationStatus = "Proven in Field" | "Launching";

export type Innovation = {
  slug: string;
  title: string;
  status: InnovationStatus;
  description: string;
  stat?: string;
  icon: LucideIcon;
};

export const innovationStatuses: InnovationStatus[] = ["Proven in Field", "Launching"];

export const innovations: Innovation[] = [
  {
    slug: "r98-rotor",
    title: "R98 Rotor",
    status: "Proven in Field",
    description:
      "Our current-generation desiccant rotor, regenerating at 100°C, already running across our installed base.",
    icon: RotateCw,
  },
  {
    slug: "r80-desiccant-rotor",
    title: "R80 Desiccant Rotor",
    status: "Launching",
    description:
      "The successor to our R98 series. R80 uses MOF (metal-organic framework) material, the same class of material being explored for next-generation gas storage and carbon capture, and regenerates at just 80°C, well below what R98 or conventional silica gel rotors need.",
    icon: Atom,
  },
  {
    slug: "heat-pump-integration",
    title: "Heat Pump Integration",
    status: "Launching",
    description:
      "We're pairing the R80 rotor with an integrated heat pump, using recovered heat for reactivation instead of drawing fresh energy.",
    icon: Recycle,
  },
  {
    slug: "fbd-airmax",
    title: "FBD-AirMax",
    status: "Launching",
    description:
      "A purpose-built AHU for fluid bed dryers, matched precisely to drying airflow and thermal profile.",
    stat: "Minimum 40% energy savings vs. conventional AHU-for-FBD setups",
    icon: Wind,
  },
  {
    slug: "vd2-heat-recovery",
    title: "VD2.0 Heat Recovery",
    status: "Proven in Field",
    description:
      "A plate heat exchanger installed on the reactivation side recovers waste heat that would otherwise be exhausted.",
    stat: "25–30% energy savings across executed projects",
    icon: Layers,
  },
  {
    slug: "thyristor-based-control",
    title: "Thyristor-Based Control",
    status: "Proven in Field",
    description:
      "Thyristor-controlled heating in place of simple on/off staging, for smoother regulation and less wasted energy.",
    stat: "18–20% energy savings vs. non-thyristor control",
    icon: Cpu,
  },
];
