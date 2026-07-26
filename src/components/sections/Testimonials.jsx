import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { testimonials } from "../../data/testimonials";

/**
 * Single-card slider cycling through the real testimonials. Kept to one
 * visible card at a time on all breakpoints so long quotes stay
 * readable — with prev/next controls and dot indicators.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const goTo = (i) => setIndex((i + total) % total);

  const current = testimonials[index];

  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="What Parents Say"
          title="Trusted by Families in Aligarh"
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="premium-shadow relative overflow-hidden rounded-[2rem] border border-navy-900/8 bg-gradient-to-br from-cream-50 via-white to-blue-50 px-7 py-12 text-center sm:px-16 sm:py-16">
            <span className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold-400/15 blur-2xl" />
            <Quote className="relative mx-auto text-gold-500" size={40} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-8 text-ink-700 sm:text-lg">
                  {current.quote}
                </p>
                <p className="mt-8 text-lg font-extrabold text-navy-950">
                  {current.name}
                </p>
                <p className="text-sm text-ink-500">{current.relation}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / next controls */}
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous testimonial"
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl bg-white text-navy-900 shadow-lg transition-all hover:bg-navy-900 hover:text-white sm:-translate-x-7"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next testimonial"
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl bg-white text-navy-900 shadow-lg transition-all hover:bg-navy-900 hover:text-white sm:translate-x-7"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show testimonial from ${t.name}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-gold-500" : "w-2.5 bg-navy-900/20"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
