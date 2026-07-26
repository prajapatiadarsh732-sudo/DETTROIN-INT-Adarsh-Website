import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { faqs } from "../../data/faqs";

/**
 * Accessible accordion — one question open at a time, keyboard operable
 * (native <button> triggers), animated height/opacity on open/close.
 */
export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0].id);

  return (
    <section className="bg-cream-100/60 py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Have Questions?"
          title="Frequently Asked Questions"
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`premium-shadow overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? "border-gold-500/45" : "border-navy-900/7"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span className="text-sm font-extrabold text-navy-950 sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-navy-900 text-gold-400"
                        : "bg-cream-100 text-navy-800"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 text-sm leading-relaxed text-ink-500">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
