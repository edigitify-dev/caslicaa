import { ArrowUpRight } from "lucide-react";
import { CmsText } from "@/components/cms/content";

export function ApplicationProcess() {
  return (
    <section
      aria-labelledby="hiring-process-heading"
      className="bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <h2
          id="hiring-process-heading"
          className="text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl"
        >
          <CmsText>A straightforward way to apply.</CmsText>
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {[
            {
              number: "01",
              title: "Find your fit",
              description:
                "Explore our openings and read the responsibilities and experience for each role.",
            },
            {
              number: "02",
              title: "Introduce yourself",
              description:
                "Share your contact details and CV. Add a short note if there is more you would like us to know.",
            },
            {
              number: "03",
              title: "Let’s start a conversation",
              description:
                "Our HR team reviews your application and gets in touch if your experience fits the role.",
            },
          ].map((step) => (
            <li key={step.number} className="border-t border-zinc-200 pt-6">
              <span className="text-primary text-sm font-semibold">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
                <CmsText>{step.title}</CmsText>
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                <CmsText>{step.description}</CmsText>
              </p>
            </li>
          ))}
        </ol>
        <a
          href="#open-positions"
          className="bg-primary hover:bg-primary-hover focus-visible:outline-primary mt-9 inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <CmsText>Find your role</CmsText>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
