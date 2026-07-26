import { motion } from "framer-motion";
import {
  MessageCircleHeart,
  ShieldCheck,
  HandHeart,
  AlarmClock,
  Heart,
  BadgeCheck,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { coreValues } from "../../data/coreValues";

// Explicit map for tree-shaking (see note in AcademicCard.jsx).
const ICONS = {
  MessageCircleHeart,
  ShieldCheck,
  HandHeart,
  AlarmClock,
  Heart,
  BadgeCheck,
};

/**
 * Core values on a deep-navy band so this section reads as a clear
 * beat-change from the white/cream sections around it.
 */
export default function CoreValues() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-gold-400 via-gold-500 to-[#d69324] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Value-Based Education"
          title="The Values We Build In Every Student"
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {coreValues.map((value, index) => {
            const Icon = ICONS[value.icon] || Heart;
            return (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group flex flex-col items-center gap-4 rounded-[1.5rem] border border-white/50 bg-white/88 px-4 py-7 text-center shadow-xl shadow-navy-950/10 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:bg-white"
              >
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-extrabold text-navy-950 sm:text-base">
                  {value.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
