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

// Staggered grid layout sizes for visual variety
const gridClasses = [
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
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
        <AnimatedSection className="mb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                Gallery
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Our Work in Action
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs md:text-right leading-relaxed">
              A glimpse into the projects and events transforming communities every day.
            </p>
          </div>
          <div className="mt-6 h-px bg-gradient-to-r from-primary/20 via-secondary/30 to-transparent" />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.title}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.09, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setLightbox(i)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${gridClasses[i]} ${
                i === 0 ? "aspect-[4/3]" : i === 4 ? "aspect-[4/3]" : "aspect-[3/2]"
              }`}
              style={{ transition: "box-shadow 0.3s ease" }}
            >
              <motion.img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              {/* Always-visible gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />

              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/60 mb-0.5">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="text-sm font-bold text-primary-foreground leading-tight">{photo.title}</p>
                <p className="text-xs text-primary-foreground/60 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.desc}
                </p>
              </div>

              {/* Corner expand icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-primary-foreground">
                  <path d="M7.5 1.5H10.5V4.5M4.5 10.5H1.5V7.5M10.5 1.5L6.5 5.5M1.5 10.5L5.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)" }}
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 md:left-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 md:right-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].title}
                className="w-full rounded-xl md:rounded-2xl object-contain max-h-[70vh]"
              />
              <div className="text-center mt-5">
                <p className="text-xs uppercase tracking-widest text-white/40 mb-1">
                  {String(lightbox + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                </p>
                <p className="text-base md:text-lg font-bold text-white">
                  {photos[lightbox].title}
                </p>
                <p className="text-xs md:text-sm text-white/50 mt-1">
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
