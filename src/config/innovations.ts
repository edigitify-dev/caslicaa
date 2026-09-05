import { Atom, Cpu, Layers, Recycle, RotateCw, Wind, type LucideIcon } from "lucide-react";

export type InnovationStatus = "Proven in Field" | "Launching";

export type Innovation = {
  slug: string;
  title: string;
  category: string;
  status: InnovationStatus;
  description: string;
  stat?: string;
  technicalNote?: string;
  image: string;
  icon: LucideIcon;
};

export const innovationStatuses: InnovationStatus[] = ["Proven in Field", "Launching"];

export const innovations: Innovation[] = [
  {
    slug: "r98-rotor",
    title: "R98 High-Density Desiccant Rotor",
    category: "Rotor Technology",
    status: "Proven in Field",
    description:
      "Our current-generation synthesized desiccant matrix, engineered for reactivation at 100°C. Delivers consistent dew points down to -40°C across installed industrial facilities worldwide.",
    stat: "Standard baseline for industrial dehumidification",
    technicalNote: "Synthesized silica-gel honeycomb composite with high active desiccant content (>82%).",
    image: "/app1.jpeg",
    icon: RotateCw,
  },
  {
    slug: "r80-desiccant-rotor",
    title: "R80 Metal-Organic Framework (MOF) Rotor",
    category: "Next-Gen Materials",
    status: "Launching",
    description:
      "The next-generation successor to our R98 series. Utilizing porous Metal-Organic Frameworks (MOF), the R80 regenerates at just 80°C—substantially lower thermal threshold than conventional silica rotors.",
    stat: "Up to 35% reduction in reactivation energy input",
    technicalNote: "Enables direct utilization of low-grade waste heat loops from industrial chillers or solar thermal collectors.",
    image: "/applications/ultra-low.jpg",
    icon: Atom,
  },
  {
    slug: "heat-pump-integration",
    title: "Closed-Loop Heat Pump Integration",
    category: "Thermodynamics",
    status: "Launching",
    description:
      "Pairs the low-temperature R80 rotor with a custom-engineered heat pump circuit, capturing condenser heat for rotor reactivation while using the evaporator for pre-cooling.",
    stat: "COP elevated to > 4.2 in combined drying & reactivation",
    technicalNote: "Eliminates auxiliary electrical heating elements during steady-state operations.",
    image: "/app3.jpeg",
    icon: Recycle,
  },
  {
    slug: "fbd-airmax",
    title: "FBD-AirMax Dedicated AHU System",
    category: "Air Handling",
    status: "Launching",
    description:
      "Purpose-built Air Handling Unit specifically tailored for pharmaceutical Fluid Bed Dryers (FBD), precisely matching variable drying airflow demand and strict RH specifications.",
    stat: "Minimum 40% energy savings vs standard AHU setups",
    technicalNote: "Integrated dual-wheel dehumidification with high-efficiency EC fan matrices.",
    image: "/applications/drying.jpg",
    icon: Wind,
  },
  {
    slug: "vd2-heat-recovery",
    title: "VD2.0 Exhaust Heat Recovery Exchanger",
    category: "Energy Recovery",
    status: "Proven in Field",
    description:
      "High-effectiveness plate heat exchanger integrated directly onto the reactivation exhaust airflow line, pre-heating incoming reactivation air before it reaches heater coils.",
    stat: "25–30% energy savings across executed installations",
    technicalNote: "Corrosion-resistant aluminum alloy plates rated for high-moisture exhaust streams.",
    image: "/app5.jpeg",
    icon: Layers,
  },
  {
    slug: "thyristor-based-control",
    title: "Solid-State Thyristor Power Modulation",
    category: "Control Systems",
    status: "Proven in Field",
    description:
      "Replaces traditional step-staged contactors with proportional solid-state thyristor power controllers for continuous, step-less reactivation heater regulation.",
    stat: "18–20% energy savings & ±0.5°C temperature precision",
    technicalNote: "PID loop integrated directly with dew point sensor feedback to prevent over-heating.",
    image: "/app6.jpeg",
    icon: Cpu,
  },
];
