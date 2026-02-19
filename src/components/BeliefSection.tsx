import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const letters = [
  { letter: "S", word: "Sustainable Action", color: "bg-primary" },
  { letter: "A", word: "Against Poverty", color: "bg-secondary" },
  { letter: "P", word: "Promoting Learning", color: "bg-primary" },
  { letter: "L", word: "Leading Inclusion", color: "bg-secondary" },
  { letter: "I", word: "Inspiring Nature", color: "bg-primary" },
  { letter: "N", word: "Nurturing Growth", color: "bg-secondary" },
  { letter: "G", word: "Generating Impact", color: "bg-primary" },
];

const BeliefSection = () => (
  <section id="belief" className="section-padding bg-muted/50">
    <div className="max-w-5xl mx-auto text-center">
      <AnimatedSection>
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
          Our Belief
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          A Holistic Approach
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-14">
          Each letter in SAPLING represents a pillar of our commitment to
          building stronger, self-sustaining communities.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
        {letters.map((item, i) => (
          <motion.div
            key={item.letter}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1, ease: "easeOut" }}
            whileHover={{ scale: 1.08, y: -4 }}
            className="flex flex-col items-center gap-2 sm:gap-3 p-4 sm:p-6 rounded-2xl bg-card card-shadow hover:card-shadow-hover transition-shadow duration-300"
          >
            <div
              className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center`}
            >
              <span className="text-xl font-bold text-primary-foreground">
                {item.letter}
              </span>
            </div>
            <p className="text-xs font-semibold text-foreground leading-tight">
              {item.word}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BeliefSection;
