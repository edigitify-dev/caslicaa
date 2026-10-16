"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { siteConfig } from "@/config/site";
import { industries } from "@/config/industries";
import { slugify } from "@/config/applications";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [subExpanded, setSubExpanded] = useState<string | null>(null);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-9 items-center justify-center rounded-md text-white"
      >
        {open ? (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="6" y1="18" x2="18" />
          </svg>
        ) : (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="13" x2="20" y2="13" />
            <line x1="4" y1="19" x2="20" y2="19" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="bg-primary-dark border-b border-white/10 absolute inset-x-0 top-16 z-50 flex max-h-[85vh] overflow-y-auto flex-col gap-1 px-6 py-4 shadow-2xl"
          >
            <div className="border-b border-white/10 pb-3 mb-2">
              <LanguageSwitcher mobile />
            </div>
            {siteConfig.nav.map((item) => {
              const children = "children" in item ? (item.children as readonly any[]) : undefined;

              if (!children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-2 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                );
              }

              const isExpanded = expanded === item.label;
              const isIndustriesNav = item.label === "Industries & Applications";

              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between rounded-md px-2 py-2 text-sm font-bold text-white">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="transition-colors hover:text-primary-light"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpanded((prev) => (prev === item.label ? null : item.label))
                      }
                      className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/10"
                    >
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-300 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="overflow-hidden pl-3 flex flex-col gap-1 border-l-2 border-white/10 ml-2 my-1"
                      >
                        {children.map((child) => {
                          let subChildren =
                            "children" in child ? (child.children as readonly any[]) : undefined;

                          if (isIndustriesNav && !subChildren) {
                            const matchInd = industries.find((i) => child.href.includes(i.slug));
                            if (matchInd && matchInd.subApplications.length > 0) {
                              subChildren = matchInd.subApplications.map((sub) => ({
                                label: sub,
                                href: `/applications/${slugify(sub)}`,
                              }));
                            }
                          }

                          const isSubExpanded = subExpanded === child.label;

                          return (
                            <div key={child.label}>
                              <div className="flex items-center justify-between py-1.5 px-2 rounded-md hover:bg-white/10">
                                <Link
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center gap-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:text-white"
                                >
                                  {child.image && (
                                    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-black/40 border border-white/10 p-0.5">
                                      <Image
                                        src={child.image}
                                        alt={child.label}
                                        width={24}
                                        height={24}
                                        className="h-full w-full object-contain"
                                      />
                                    </span>
                                  )}
                                  <span>{child.label}</span>
                                </Link>
                                {subChildren && subChildren.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSubExpanded((prev) =>
                                        prev === child.label ? null : child.label
                                      )
                                    }
                                    className="p-1 text-zinc-400 hover:text-white"
                                  >
                                    <ChevronDown
                                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                        isSubExpanded ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {subChildren && isSubExpanded && (
                                <div className="pl-4 border-l border-primary-light/30 ml-2 my-1 flex flex-col gap-1">
                                  {subChildren.map((sub) => (
                                    <Link
                                      key={sub.label}
                                      href={sub.href}
                                      onClick={() => setOpen(false)}
                                      className="py-1 text-[11px] font-semibold text-zinc-400 hover:text-primary-light"
                                    >
                                      {sub.label}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
