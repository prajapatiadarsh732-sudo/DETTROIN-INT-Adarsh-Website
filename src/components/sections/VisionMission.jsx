import { motion } from "framer-motion";
import {
  Eye,
  Target,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const missionPoints = [
  "Deliver high-quality education",
  "Encourage curiosity and creativity",
  "Develop strong academic foundations",
  "Promote discipline and ethical values",
  "Prepare students for future opportunities",
];

export default function VisionMission() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10">
        {/* Top heading */}
        <div className="mb-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
            <Sparkles size={14} />
            Our Purpose
          </div>

          <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">
            Building knowledge, character
            <span className="block text-amber-400">and future-ready students.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Our vision and mission guide every learning experience, activity,
            and decision at the school.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Vision Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-sm sm:p-8"
          >
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-amber-400/10 blur-3xl transition-all duration-500 group-hover:bg-amber-400/20" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20">
                  <Eye size={25} />
                </span>

                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-all group-hover:border-amber-400/30 group-hover:text-amber-300">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                What we aspire to become
              </p>

              <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                Our Vision
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                To create confident, responsible, and innovative individuals
                who contribute positively to society.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="text-sm font-semibold leading-7 text-slate-200">
                  We aim to help every student discover their strengths, think
                  independently, and grow into a responsible citizen.
                </p>
              </div>
            </div>
          </motion.article>

          {/* Mission Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-black/20 sm:p-8"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-100 blur-3xl transition-all duration-500 group-hover:bg-amber-200" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-amber-400 shadow-lg shadow-slate-900/20">
                  <Target size={25} />
                </span>

                <span className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-400 transition-all group-hover:border-amber-300 group-hover:bg-amber-50 group-hover:text-amber-600">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-amber-600">
                How we achieve our vision
              </p>

              <h3 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Our Mission
              </h3>

              <ul className="mt-6 space-y-3">
                {missionPoints.map((point, index) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: 0.15 + index * 0.06,
                    }}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 transition-all hover:border-amber-200 hover:bg-amber-50"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-amber-600"
                    />

                    <span className="text-sm font-semibold leading-6 text-slate-700">
                      {point}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}