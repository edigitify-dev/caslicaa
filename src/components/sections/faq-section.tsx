"use client";

import { useState } from "react";
import { CmsText } from "@/components/cms/content";

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqSection({
  items,
  className = "",
  id = "frequently-asked-questions",
  title = "Frequently asked questions",
}: {
  items: FaqItem[];
  className?: string;
  id?: string;
  title?: string;
}) {
  if (!items.length) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-36 py-14 md:py-20 lg:py-24 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-16 xl:px-20">
        <div className="lg:col-span-4">
          <h2
            id={`${id}-heading`}
            className="max-w-sm text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-5xl"
          >
            <CmsText>{title}</CmsText>
          </h2>
        </div>
        <div className="divide-y divide-zinc-200 lg:col-span-8">
          {items.map((item, index) => (
            <FaqItemRow key={item.question} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItemRow({ item, index }: { item: FaqItem; index: number }) {
  const [open, setOpen] = useState(false);
  const answerId = `faq-answer-${index}`;
  const questionId = `faq-question-${index}`;

  return (
    <div className="py-5 first:pt-0">
      <button
        id={questionId}
        type="button"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-11 w-full items-center justify-between gap-6 text-left text-base font-medium text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-lg"
      >
        <span>
          <CmsText>{item.question}</CmsText>
        </span>
        <span
          aria-hidden="true"
          className={`text-primary shrink-0 text-2xl leading-none transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "rotate-45" : "rotate-0"}`}
        >
          +
        </span>
      </button>
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pt-3 pr-8 text-sm leading-7 text-zinc-600 sm:text-base sm:leading-8">
            <CmsText>{item.answer}</CmsText>
          </p>
        </div>
      </div>
    </div>
  );
}
