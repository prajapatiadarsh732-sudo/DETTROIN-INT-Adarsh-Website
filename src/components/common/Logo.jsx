import { GraduationCap } from "lucide-react";

/**
 * Text-based mark using the real school name/identity. Built from a
 * simple icon + wordmark rather than a copied graphic, so it renders
 * crisply at any size without an external image asset.
 */
export default function Logo({ light = false }) {
  return (
    <a
      href="#home"
      className="flex items-center gap-2.5 shrink-0"
      aria-label="Excellence International School — Home"
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full ${
          light ? "bg-gold-500 text-navy-950" : "bg-navy-950 text-gold-400 shadow-lg shadow-navy-900/15"
        }`}
      >
        <GraduationCap size={20} strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-base font-extrabold tracking-[-0.035em] sm:text-lg ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          Excellence International
        </span>
        <span
          className={`text-[10px] sm:text-xs font-medium uppercase tracking-widest ${
            light ? "text-gold-400" : "text-gold-600"
          }`}
        >
          School, Aligarh
        </span>
      </span>
    </a>
  );
}
