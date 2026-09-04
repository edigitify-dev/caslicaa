import {
  Building2,
  GraduationCap,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type CsrInitiative = {
  number: string;
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
};

export const csrPillars = [
  {
    title: "Technical Skill Development",
    description:
      "Empowering local youth with practical vocational HVAC & dehumidification engineering skills.",
    icon: GraduationCap,
  },
  {
    title: "Community Welfare & Health",
    description:
      "Supporting community health drives, clean water initiatives, and local healthcare infrastructure.",
    icon: HeartHandshake,
  },
  {
    title: "Environmental Responsibility",
    description:
      "Afforestation drives, zero-waste plant policies, and eco-friendly manufacturing practices.",
    icon: Leaf,
  },
  {
    title: "Ethical Workplaces & Diversity",
    description:
      "Fostering inclusive, safe, and empowering working conditions for all team members and partners.",
    icon: ShieldCheck,
  },
];

export const csrInitiatives: CsrInitiative[] = [
  {
    number: "01",
    title: "Industrial Apprenticeship & Skill Programs",
    category: "Education & Skilling",
    description:
      "We partner with technical institutes to offer hands-on training and apprenticeships in HVAC, sheet metal fabrication, and electrical assembly.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Community Health & Clean Water Drives",
    category: "Healthcare",
    description:
      "Regular health checkup camps for factory workers and neighboring communities, alongside clean drinking water installation projects.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Local Afforestation & Green Belt Development",
    category: "Environment",
    description:
      "Planting indigenous tree species around our manufacturing hubs in Delhi NCR to increase green cover and improve local air quality.",
    icon: Leaf,
  },
  {
    number: "04",
    title: "Fair Labor & Ethical Supply Chains",
    category: "Ethics & Governance",
    description:
      "Strict compliance with fair wage policies, safety standards, and ensuring all raw material suppliers adhere to ethical labor standards.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Employee Welfare & Safety First",
    category: "Workplace",
    description:
      "Continuous safety training programs, ergonomic workplace upgrades, and healthcare coverage for workers and their families.",
    icon: Users,
  },
  {
    number: "06",
    title: "Supporting Regional Industrial Eco-systems",
    category: "Community Development",
    description:
      "Prioritizing local vendors and MSME suppliers to boost regional economic growth and sustainable industrial development.",
    icon: Building2,
  },
];
