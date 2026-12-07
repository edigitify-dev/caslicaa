import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-primary-dark relative isolate flex min-h-[85svh] flex-1 items-center overflow-hidden px-5 pt-[calc(var(--site-header-height)+3rem)] pb-16 text-white sm:px-6 md:py-36"
    >
      <meta name="robots" content="noindex, follow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(50,182,153,0.2),transparent_65%)]"
      />

      <div className="mx-auto w-full max-w-3xl text-center">
        <p
          aria-hidden="true"
          className="text-[clamp(7rem,24vw,14rem)] leading-none font-semibold tracking-[-0.08em] text-white/15 select-none"
        >
          404
        </p>
        <h1
          id="not-found-heading"
          className="mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl"
        >
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
          The page you are looking for may have moved or no longer exists.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full border border-white/15 focus-visible:ring-white",
            )}
          >
            <Home aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            href="/products"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "rounded-full border-white/40 text-white hover:bg-white/10 focus-visible:ring-white",
            )}
          >
            Explore products
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-white/65">
          <span>Need help finding a solution?</span>{" "}
          <Link
            href="/contact"
            className="rounded-sm font-medium text-white underline underline-offset-4 transition-colors hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Contact our team
          </Link>
        </p>
      </div>
    </section>
  );
}
