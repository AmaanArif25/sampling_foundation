import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const letters = [
  { letter: "S", word: "Sustainable Action", index: 0 },
  { letter: "A", word: "Against Poverty", index: 1 },
  { letter: "P", word: "Promoting Learning", index: 2 },
  { letter: "L", word: "Leading Inclusion", index: 3 },
  { letter: "I", word: "Inspiring Nature", index: 4 },
  { letter: "N", word: "Nurturing Growth", index: 5 },
  { letter: "G", word: "Generating Impact", index: 6 },
];

const BeliefSection = () => (
  <section id="belief" className="section-padding bg-muted/50">
    <div className="max-w-5xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
          Our Belief
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          A Holistic Approach
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm">
          Each letter in SAPLING represents a pillar of our commitment to
          building stronger, self-sustaining communities.
        </p>
      </AnimatedSection>

      {/* Large display word — editorial style */}
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {letters.map((item) => (
          <motion.div
            key={item.letter}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: item.index * 0.08 }}
            whileHover={{ y: -8 }}
            className="group flex flex-col items-center gap-3 cursor-default"
          >
            {/* Large letter tile */}
            <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl bg-card border border-border group-hover:border-primary/40 transition-all duration-300 shadow-sm group-hover:shadow-md">
              {/* Subtle background fill on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span
                className={`relative text-2xl md:text-3xl font-extrabold tracking-tight transition-colors duration-300 ${
                  item.index % 2 === 0 ? "text-primary group-hover:text-primary" : "text-secondary-foreground group-hover:text-secondary"
                }`}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {item.letter}
              </span>
              {/* Active dot */}
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full border-2 border-background bg-transparent group-hover:bg-secondary transition-all duration-300" />
            </div>
            {/* Word label */}
            <p className="text-xs font-semibold text-muted-foreground text-center leading-tight max-w-[72px] md:max-w-[88px] group-hover:text-foreground transition-colors duration-300">
              {item.word}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom separator line */}
      <div className="mt-16 flex items-center gap-4">
        <div className="flex-1 h-px bg-border" />
        <p className="text-xs text-muted-foreground uppercase tracking-widest px-4">
          SAPLING Foundation
        </p>
        <div className="flex-1 h-px bg-border" />
      </div>
    </div>
  </section>
);

export default BeliefSection;
