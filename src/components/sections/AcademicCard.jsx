import { motion } from "framer-motion";
import {
  Baby,
  BookOpen,
  GraduationCap,
  Heart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

// Explicit map so bundlers can tree-shake — avoids pulling in the
// entire icon set via a wildcard import.
const ICONS = { Baby, BookOpen, GraduationCap, Heart };

/**
 * Single academic-stage card. Icon name comes from the data file as a
 * string and is resolved here against the local icon map above.
 */
export default function AcademicCard({ program, index }) {
  const Icon = ICONS[program.icon] || BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="premium-shadow group relative flex flex-col overflow-hidden rounded-[1.6rem] border border-navy-900/8 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/35 sm:p-7"
    >
      <span className="absolute right-0 top-0 h-24 w-24 -translate-y-1/2 translate-x-1/2 rounded-full bg-gold-400/10 transition-transform duration-500 group-hover:scale-[1.8]" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 shadow-lg shadow-navy-950/15 transition-all duration-300 group-hover:-rotate-3 group-hover:bg-gold-500 group-hover:text-navy-950">
        <Icon size={22} />
      </span>

      <h3 className="relative mt-6 text-xl font-extrabold text-navy-950">{program.name}</h3>
      <p className="relative mt-3 text-sm leading-6 text-ink-500">
        {program.description}
      </p>

      <ul className="relative mt-5 space-y-2.5 border-t border-navy-900/7 pt-5">
        {program.focus.slice(0, 3).map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs font-medium leading-5 text-ink-500">
            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-gold-600" />
            {item}
          </li>
        ))}
      </ul>

      <a
        href="#admission"
        className="relative mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-navy-800 transition-colors group-hover:text-gold-600"
      >
        Learn More
        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
    </motion.div>
  );
}
