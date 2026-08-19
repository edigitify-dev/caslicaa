export const siteConfig = {
  name: "Caslica",
  description:
    "A Next.js application built with a clean, scalable architecture.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: "",
  },
  nav: [{ label: "Home", href: "/" }],
} as const;

export type SiteConfig = typeof siteConfig;
