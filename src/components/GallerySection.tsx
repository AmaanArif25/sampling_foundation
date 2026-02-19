import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const photos = [
  { src: gallery1, title: "Community Education", desc: "Children learning together under the shade of a tree." },
  { src: gallery2, title: "Women Empowerment", desc: "Women building skills and confidence at our workshops." },
  { src: gallery3, title: "Tree Plantation Drive", desc: "Volunteers planting saplings for a greener tomorrow." },
  { src: gallery4, title: "Healthcare Camp", desc: "Medical professionals serving rural communities." },
  { src: gallery5, title: "Food Distribution", desc: "Volunteers ensuring no one goes hungry." },
  { src: gallery6, title: "Skill Development", desc: "Youth learning digital skills for the future." },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () => setLightbox((i) => (i !== null ? (i - 1 + photos.length) % photos.length : null)),
    []
  );
  const next = useCallback(
    () => setLightbox((i) => (i !== null ? (i + 1) % photos.length : null)),
    []
  );

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Gallery
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Work in Action
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A glimpse into the projects and events transforming communities every day.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setLightbox(i)}
              className="group relative rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-shadow duration-300 aspect-[3/2] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-5">
                <div className="text-left">
                  <p className="text-sm font-semibold text-primary-foreground">{photo.title}</p>
                  <p className="text-xs text-primary-foreground/70 mt-0.5">{photo.desc}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-2 md:left-6 p-2 rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-2 md:right-6 p-2 rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].title}
                className="w-full rounded-xl md:rounded-2xl object-contain max-h-[70vh]"
              />
              <div className="text-center mt-4">
                <p className="text-base md:text-lg font-semibold text-primary-foreground">
                  {photos[lightbox].title}
                </p>
                <p className="text-xs md:text-sm text-primary-foreground/60 mt-1">
                  {photos[lightbox].desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
