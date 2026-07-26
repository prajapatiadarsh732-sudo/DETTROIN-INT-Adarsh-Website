import { motion } from "framer-motion";

/**
 * Standard heading block for every homepage section: small eyebrow label
 * with the ruled-notebook signature accent, then a headline and optional
 * supporting copy. Keeps heading rhythm identical across sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}) {
  const alignment =
    align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col ${alignment} max-w-3xl ${
        align === "center" ? "mx-auto" : ""
      } mb-11 sm:mb-14`}
    >
      {eyebrow && (
        <span
          className={`rule-accent mb-6 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] ${
            light ? "text-gold-400" : "text-gold-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-[-0.045em] ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-sm sm:text-base lg:text-[17px] leading-7 ${
            light ? "text-white/80" : "text-ink-500"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
