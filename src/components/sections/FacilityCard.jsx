import { motion } from "framer-motion";
import {
  Trophy,
  Palette,
  Bus,
  Mic2,
  FlaskConical,
  Compass,
} from "lucide-react";

// Explicit map for tree-shaking (see note in AcademicCard.jsx).
const ICONS = { Trophy, Palette, Bus, Mic2, FlaskConical, Compass };

export default function FacilityCard({ facility, index }) {
  const Icon = ICONS[facility.icon] || Trophy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="premium-shadow group relative overflow-hidden rounded-[1.6rem] border border-navy-900/8 bg-gradient-to-br from-white to-cream-50 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/35 sm:p-8"
    >
      {/* Subtle corner accent that grows on hover — signature ties back
          to the ruled-notebook motif without repeating it literally */}
      <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold-500/10 transition-transform duration-500 group-hover:scale-[2.2]" />

      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 shadow-lg shadow-navy-950/15 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
        <Icon size={22} />
      </span>
      <h3 className="relative mt-6 text-lg font-extrabold text-navy-950 sm:text-xl">
        {facility.title}
      </h3>
      <p className="relative mt-3 text-sm leading-6 text-ink-500">
        {facility.description}
      </p>
    </motion.div>
  );
}
