import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import VisionMission from "./VisionMission";
import { siteInfo } from "../../data/siteInfo";

// Real school photo, hotlinked from the existing site (see note in
// Hero.jsx about self-hosting images for production).
const ABOUT_IMAGE =
  "https://excellenceinternationalschool.com/wp-content/uploads/2026/03/Home-Banner-1.png";

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="relative px-2 pb-5 sm:px-5"
          >
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-[2rem] bg-gold-400/25" />
            <div className="absolute -bottom-2 -right-2 h-2/3 w-2/3 rounded-[2rem] bg-navy-900/8" />
            <div className="premium-shadow relative overflow-hidden rounded-[2rem] border-[6px] border-white">
              <img
                src={ABOUT_IMAGE}
                alt="Excellence International School campus and students"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035]"
                loading="lazy"
              />
            </div>
            <div className="absolute bottom-0 right-0 hidden sm:flex rounded-2xl border border-white/10 bg-navy-950 px-6 py-5 text-white shadow-2xl">
              <span className="rule-accent text-sm font-semibold text-gold-400">
                Aligarh, Uttar Pradesh
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <span className="rule-accent inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-gold-600">
              About Our School
            </span>
            <h2 className="mt-7 text-3xl font-extrabold leading-[1.12] text-navy-950 sm:text-4xl lg:text-5xl">
              A Modern Approach to Balanced Education
            </h2>
            <p className="mt-6 text-sm leading-7 text-ink-500 sm:text-base">
              {siteInfo.name}, Aligarh is dedicated to providing modern
              education with a balanced approach to academics, co-curricular
              activities, and character development.
            </p>
            <p className="mt-4 text-sm leading-7 text-ink-500 sm:text-base">
              The school believes education should develop knowledge,
              critical thinking, discipline, and life skills. With a
              student-focused approach and supportive learning environment,
              children grow into confident and responsible individuals —
              every learner receives personal attention and encouragement
              to achieve their goals.
            </p>
            <Button as="a" href="#academics" variant="outline" className="mt-7">
              Learn More
              <ArrowRight size={17} />
            </Button>
          </motion.div>
        </div>

        <div className="mt-24 sm:mt-28">
          <SectionHeading
            eyebrow="Our Purpose"
            title="Vision & Mission"
            align="center"
          />
          <VisionMission />
        </div>
      </Container>
    </section>
  );
}
