import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Lightbulb,
  Users,
  ShieldCheck,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { whyChooseUs } from "../../data/whyChooseUs";

// Explicit map for tree-shaking (see note in AcademicCard.jsx).
const ICONS = { ClipboardCheck, Lightbulb, Users, ShieldCheck };

export default function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-navy-950 py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why Families Choose Us"
          title="Why Excellence International School is the Best School in Aligarh"
          description="A structured academic system, dedicated faculty, and a safe campus come together to give every student the best environment to learn and grow."
          light
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, index) => {
            const Icon = ICONS[item.icon] || ClipboardCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card group rounded-[1.6rem] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold-400/35 sm:p-7"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400 text-navy-950 shadow-lg shadow-gold-500/15 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-lg font-extrabold text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
