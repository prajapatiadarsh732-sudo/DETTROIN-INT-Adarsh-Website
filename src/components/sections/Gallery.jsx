import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ImageLightbox from "./ImageLightbox";
import { galleryImages } from "../../data/gallery";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="overflow-hidden bg-navy-950 py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Life at Excellence"
          title="A Glimpse Into Our School"
          description="Moments from classrooms, activities, and everyday school life at Excellence International School."
          light
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-5">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${
                index === 0 || index === 5
                  ? "aspect-[4/3] sm:col-span-7"
                  : "aspect-[4/3] sm:col-span-5"
              }`}
              aria-label={`View larger image: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-navy-950/50 via-transparent to-transparent transition-colors duration-300 group-hover:bg-navy-950/40">
                <ZoomIn
                  size={26}
                  className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </span>
            </motion.button>
          ))}
        </div>
      </Container>

      <ImageLightbox
        images={galleryImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
