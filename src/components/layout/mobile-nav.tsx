"use client";




import { CmsText, CmsImage as Image, CmsLink as Link } from "@/components/cms/content";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";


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
    <div className="xl:hidden">
      <button
        type="button"
        aria-label="Toggle menu"
        aria-controls="mobile-navigation"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
            <line x1="6" y1="18" x2="18" y2="6" />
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
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="bg-primary-dark absolute inset-x-0 top-full z-50 flex max-h-[calc(100dvh-68px)] flex-col gap-1 overflow-y-auto border-y border-white/10 px-5 pt-4 pb-6 shadow-2xl sm:px-6 md:max-h-[calc(100dvh-72px)] lg:px-8 xl:hidden"
          >
            <div className="mb-2 border-b border-white/10 pb-3">
              <LanguageSwitcher mobile />
            </div>
            {siteConfig.nav.map((item) => {
              const children =
                "children" in item
                  ? (item.children as readonly any[])
                  : undefined;

              if (!children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <CmsText>{item.label}</CmsText>
                  </Link>
                );
              }

              const isExpanded = expanded === item.label;
              const isIndustriesNav =
                item.label === "Industries & Applications";

              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-white">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="hover:text-primary-light transition-colors"
                    >
                      <CmsText>{item.label}</CmsText>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpanded((prev) =>
                          prev === item.label ? null : item.label,
                        )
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
                        className="my-1 ml-3 flex flex-col gap-1 overflow-hidden border-l border-white/15 pl-3"
                      >
                        {children.map((child) => {
                          let subChildren =
                            "children" in child
                              ? (child.children as readonly any[])
                              : undefined;

                          if (isIndustriesNav && !subChildren) {
                            const matchInd = industries.find((i) =>
                              child.href.includes(i.slug),
                            );
                            if (
                              matchInd &&
                              matchInd.subApplications.length > 0
                            ) {
                              subChildren = matchInd.subApplications.map(
                                (sub) => ({
                                  label: sub,
                                  href: `/applications/${slugify(sub)}`,
                                }),
                              );
                            }
                          }

                          const isSubExpanded = subExpanded === child.label;

                          return (
                            <div key={child.label}>
                              <div className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-white/10">
                                <Link
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center gap-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:text-white"
                                >
                                  {child.image && (
                                    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-black/40 p-0.5">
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
                                        prev === child.label
                                          ? null
                                          : child.label,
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
                                <div className="border-primary-light/30 my-1 ml-2 flex flex-col gap-1 border-l pl-4">
                                  {subChildren.map((sub) => (
                                    <Link
                                      key={sub.label}
                                      href={sub.href}
                                      onClick={() => setOpen(false)}
                                      className="hover:text-primary-light py-1 text-[11px] font-semibold text-zinc-400"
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
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="text-primary-dark mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold shadow-sm transition-colors hover:bg-emerald-50"
            >
              <CmsText>Get in Touch</CmsText>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
