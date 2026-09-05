import { Activity, Factory, FileCheck2, ShieldCheck, type LucideIcon } from "lucide-react";

export type LegacyPrinciple = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const legacyPrinciples: LegacyPrinciple[] = [
  {
    icon: Activity,
    title: "Long-term by design",
    description:
      "We size for the decade a system has to run, not the day it ships. Right-sizing and serviceability come before margin in every design review.",
  },
  {
    icon: ShieldCheck,
    title: "Trust as infrastructure",
    description:
      "Repeat AMC contracts and clients who come back aren't a tagline for us. They're the actual scoreboard we track.",
  },
  {
    icon: FileCheck2,
    title: "Innovation with proof attached",
    description:
      "Every new technology we ship carries a badge, Launching or Proven in Field, because innovation without follow-through is just noise.",
  },
  {
    icon: Factory,
    title: "Young company, no shortcuts",
    description:
      "Some of the names we compete with have been at this for sixty years. Casilica itself is twelve, and we're not going to claim otherwise. But the engineering instincts here didn't start from zero: the promoter group behind Casilica has been building air-treatment equipment for over four decades. We just intend to earn the rest of that trust faster, the only way it's ever actually earned: one honest project at a time.",
  },
];

export const legacyStats = [
  { value: 12, suffix: "+", label: "Years of Casilica" },
  { value: 40, suffix: "+", label: "Years of group engineering heritage" },
];
