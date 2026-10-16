import { Quote, User } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { testimonials } from "@/config/testimonials";

export function TestimonialsSection() {
  return (
    <section className="relative border-t border-black/5 bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <div className="mb-10 max-w-2xl md:mb-14">
          <Reveal>
            <div className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-primary-light">
              WHAT CLIENTS SAY
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
              Feedback from the facilities we&apos;ve worked in.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author + index} delay={Math.min(index, 3) * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-zinc-50 p-7 md:p-8">
                <Quote className="h-8 w-8 text-primary/20" strokeWidth={1.5} />
                <p className="mt-4 flex-1 text-base font-medium italic leading-relaxed text-zinc-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-black/10 pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-zinc-400 ring-1 ring-inset ring-black/10">
                    <User className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-zinc-900">{testimonial.author}</div>
                    <div className="text-xs font-medium text-zinc-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
