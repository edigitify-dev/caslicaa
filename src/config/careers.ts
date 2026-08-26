import {
  Clock,
  Compass,
  Factory,
  Globe,
  Handshake,
  ShieldCheck,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type CareerValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const careerValues: CareerValue[] = [
  {
    icon: Target,
    title: "Engineering-led",
    description:
      "We partner with Seibu Giken DST (Sweden) on rotor technology and invest continuously in R&D, so the work is genuinely technical, not just assembly.",
  },
  {
    icon: Factory,
    title: "Built in-house, end to end",
    description:
      "Every unit is fabricated, assembled and tested at our own facility, so you see a system through from the first weld to final dispatch.",
  },
  {
    icon: Clock,
    title: "Built for the long run",
    description:
      "We size systems for a decade of operation, not a quarter's numbers. That mindset shapes how we hire and how we grow people too.",
  },
  {
    icon: Globe,
    title: "PAN-India impact",
    description:
      "From cold storage in Punjab to dry rooms in Bangalore, what you build here ends up running critical infrastructure across the country.",
  },
];

export type CareerDepartment = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const careerDepartments: CareerDepartment[] = [
  {
    icon: Compass,
    title: "Design & R&D Engineering",
    description:
      "Size and design dehumidification, AHU and dry-room systems, and push our rotor and controls technology forward.",
  },
  {
    icon: Factory,
    title: "Manufacturing & Assembly",
    description:
      "Fabricate, assemble and test systems at our Delhi NCR facility, holding the line on quality from first weld to dispatch.",
  },
  {
    icon: Wrench,
    title: "Service & Field Engineering",
    description:
      "Commission installations and support clients on-site across India, keeping systems running the way they were designed to.",
  },
  {
    icon: Handshake,
    title: "Sales & Business Development",
    description:
      "Help industries diagnose their actual moisture problem and connect them with the right engineered solution.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Testing",
    description:
      "Validate every system against its design spec before it leaves the factory floor.",
  },
];
