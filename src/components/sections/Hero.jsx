import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Award,
  Users,
  BookOpen,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import { siteInfo } from "../../data/siteInfo";

// Importing local images from src/assets/ folder
import img1 from "../../assets/image 1.png";
import img2 from "../../assets/image 2.png";
import img3 from "../../assets/image 3.png";

const SLIDER_IMAGES = [img1, img2, img3];

const STATS = [
  { icon: Users, label: "Happy Students", value: "1500+" },
  { icon: BookOpen, label: "Expert Faculty", value: "60+" },
  { icon: Award, label: "Board Results", value: "100%" },
];

const HIGHLIGHTS = [
  "CBSE Curriculum",
  "Smart Digital Classrooms",
  "World-Class Sports",
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto transition har 4 seconds mein
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % SLIDER_IMAGES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center bg-slate-950 pt-10 pb-16 text-white overflow-hidden"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      <Container className="relative z-10 py-6 lg:py-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 mb-6 backdrop-blur-md"
            >
              <Sparkles size={15} className="text-amber-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300">
                Admissions Open 2026-27 • Aligarh
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight text-white"
            >
              Shaping Future Leaders Through{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                Quality Education
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 font-normal"
            >
              {siteInfo.name} is dedicated to nurturing young minds with
              knowledge, confidence, creativity, and strong ethical values —
              building a solid foundation for academic success.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2"
            >
              {HIGHLIGHTS.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button
                as="a"
                href="#admission"
                variant="primary"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
              >
                Apply for Admission
                <ArrowRight size={18} className="ml-1" />
              </Button>

              <Button
                as="a"
                href="#about"
                variant="secondary"
                className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all"
              >
                <div className="p-1 rounded-full bg-amber-400 text-slate-950 group-hover:scale-110 transition-transform">
                  <Play size={12} className="fill-current ml-0.5" />
                </div>
                Explore Campus
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 pt-6 border-t border-slate-800 grid grid-cols-3 gap-4"
            >
              {STATS.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <IconComponent size={18} className="text-amber-400" />
                      <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {stat.value}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm text-slate-400 font-medium">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Local Image Slider */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl"
            >
              <div className="relative h-[380px] w-full overflow-hidden bg-slate-800">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={SLIDER_IMAGES[currentImageIndex]}
                    alt={`Excellence School Slide ${currentImageIndex + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              </div>

              {/* Slider Footer */}
              <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                  <ShieldCheck size={16} /> CBSE Affiliated School
                </span>

                <div className="flex items-center gap-1.5">
                  {SLIDER_IMAGES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentImageIndex === idx
                          ? "w-6 bg-amber-400"
                          : "w-2 bg-slate-700"
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
}