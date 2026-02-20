import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";

const letters = [
  { letter: "S", word: "Sustainable Action", desc: "Building systems that endure beyond immediate impact.", index: 0 },
  { letter: "A", word: "Against Poverty", desc: "Dismantling barriers that keep communities from thriving.", index: 1 },
  { letter: "P", word: "Promoting Learning", desc: "Education as the single most powerful equaliser.", index: 2 },
  { letter: "L", word: "Leading Inclusion", desc: "Every voice heard, every person valued.", index: 3 },
  { letter: "I", word: "Inspiring Nature", desc: "Harmony between people and the environment they depend on.", index: 4 },
  { letter: "N", word: "Nurturing Growth", desc: "Patient, purposeful development of potential.", index: 5 },
  { letter: "G", word: "Generating Impact", desc: "Measurable change at every scale of intervention.", index: 6 },
];

const BeliefSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="belief" ref={containerRef} className="section-padding bg-background overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <AnimatedSection className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-primary" />
            <p className="text-sm font-semibold text-primary uppercase tracking-widest">Our Belief</p>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              A Holistic Approach
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs md:text-right leading-relaxed">
              Each letter in SAPLING represents a pillar of our commitment to building stronger, self-sustaining communities.
            </p>
          </div>
        </AnimatedSection>

        {/* Main layout */}
        <div className="relative flex gap-0 md:gap-12">

          {/* Animated vertical timeline line */}
          <div className="hidden md:flex flex-col items-center w-8 shrink-0 pt-2">
            <div className="relative w-px flex-1 bg-border overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full bg-primary origin-top"
                style={{ height: lineHeight }}
              />
            </div>
          </div>

          {/* Letter rows */}
          <div className="flex-1 divide-y divide-border">
            {letters.map((item) => (
              <motion.div
                key={item.letter}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: item.index * 0.07, ease: "easeOut" }}
                className="group relative flex items-start gap-6 md:gap-10 py-7 cursor-default"
              >
                {/* Hover background sweep */}
                <motion.div
                  className="absolute inset-0 bg-primary/[0.03] origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />

                {/* Large letter */}
                <div className="relative shrink-0 w-12 flex items-center justify-center">
                  <motion.span
                    className="text-4xl md:text-5xl font-extrabold text-primary/20 group-hover:text-primary transition-colors duration-400 leading-none select-none"
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    {item.letter}
                  </motion.span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-6 min-w-0 pr-4">
                  <div className="flex items-center gap-3">
                    {/* Animated accent bar */}
                    <motion.div
                      className="shrink-0 h-4 w-0.5 bg-primary/30 group-hover:bg-primary group-hover:h-5 transition-all duration-300"
                    />
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-300 tracking-wide">
                      {item.word}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed md:max-w-[280px] md:text-right pl-5 md:pl-0 group-hover:text-foreground/70 transition-colors duration-300">
                    {item.desc}
                  </p>
                </div>

                {/* Index number — far right */}
                <div className="shrink-0 self-center">
                  <span className="text-[10px] font-mono text-muted-foreground/40 group-hover:text-primary/50 transition-colors duration-300 tabular-nums">
                    {String(item.index + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer bar */}
        <AnimatedSection delay={0.4} className="mt-16">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <div className="flex items-center gap-3 px-4">
              <div className="w-1 h-1 rounded-full bg-primary" />
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                SAPLING Foundation
              </p>
              <div className="w-1 h-1 rounded-full bg-primary" />
            </div>
            <div className="flex-1 h-px bg-border" />
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
};

export default BeliefSection;
