import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { useState } from "react";

const letters = [
  {
    letter: "S",
    word: "Sustainable Action",
    desc: "We build programs that endure — rooted in local ownership and long-term systemic change.",
    index: 0,
  },
  {
    letter: "A",
    word: "Against Poverty",
    desc: "Tackling the root causes of poverty through economic empowerment and inclusive growth.",
    index: 1,
  },
  {
    letter: "P",
    word: "Promoting Learning",
    desc: "Education is liberation. We open doors to knowledge for every child and adult.",
    index: 2,
  },
  {
    letter: "L",
    word: "Leading Inclusion",
    desc: "Every voice matters. We champion diversity, equity, and belonging at every level.",
    index: 3,
  },
  {
    letter: "I",
    word: "Inspiring Nature",
    desc: "We protect our planet by nurturing an ecological conscience within communities.",
    index: 4,
  },
  {
    letter: "N",
    word: "Nurturing Growth",
    desc: "Growth is not just economic — it's personal, communal, and deeply human.",
    index: 5,
  },
  {
    letter: "G",
    word: "Generating Impact",
    desc: "Measurable, meaningful change — from grassroots action to large-scale transformation.",
    index: 6,
  },
];

const FlipCard = ({ item }: { item: typeof letters[0] }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: item.index * 0.07, ease: "easeOut" }}
      className="group"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        className="relative w-full"
        style={{
          transformStyle: "preserve-3d",
          height: "180px",
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border bg-card overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Subtle top accent bar */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/60 via-secondary/80 to-primary/30"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: item.index * 0.1 + 0.3 }}
          />

          {/* Large letter */}
          <span
            className="text-5xl md:text-6xl font-extrabold text-foreground/10 absolute select-none"
            aria-hidden="true"
            style={{ lineHeight: 1, letterSpacing: "-0.04em" }}
          >
            {item.letter}
          </span>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
            <span className="text-3xl md:text-4xl font-black text-primary tracking-tight">
              {item.letter}
            </span>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest leading-snug">
              {item.word}
            </p>
          </div>

          {/* Flip hint */}
          <p className="absolute bottom-3 text-[10px] text-muted-foreground/50 tracking-widest uppercase">
            hover to reveal
          </p>
        </div>

        {/* Back face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/8 via-card to-secondary/8 px-5 text-center overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <motion.div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 60% 40%, hsl(var(--primary)) 0%, transparent 70%)",
            }}
          />
          <span className="text-xs font-black text-primary tracking-widest uppercase mb-2">
            {item.letter} — {item.word}
          </span>
          <p className="text-sm text-foreground/80 leading-relaxed font-medium">
            {item.desc}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BeliefSection = () => (
  <section id="belief" className="section-padding bg-muted/30">
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
          Our Belief
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          A Holistic Approach
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
          Each letter in SAPLING represents a pillar of our commitment to
          building stronger, self-sustaining communities.{" "}
          <span className="text-primary/70 font-medium">Hover each card to learn more.</span>
        </p>
      </AnimatedSection>

      {/* Card grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {letters.map((item) => (
          <FlipCard key={item.letter} item={item} />
        ))}

        {/* SAPLING full-word accent card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.56, ease: "easeOut" }}
          className="col-span-2 sm:col-span-3 md:col-span-4 mt-2"
        >
          <div className="relative flex items-center justify-center rounded-2xl border border-border bg-card overflow-hidden py-6 px-8">
            {/* Background text */}
            <span
              className="absolute text-6xl md:text-8xl font-black text-foreground/[0.03] select-none tracking-widest pointer-events-none"
              aria-hidden="true"
            >
              SAPLING
            </span>

            {/* Animated letter-by-letter reveal */}
            <div className="relative z-10 flex items-center gap-1 md:gap-2">
              {"SAPLING".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.06 }}
                  className="text-lg md:text-xl font-black text-muted-foreground/40 tracking-widest uppercase"
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="ml-4 text-xs font-semibold text-muted-foreground/50 uppercase tracking-[0.3em]"
              >
                Foundation
              </motion.span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Separator */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-16 h-px bg-gradient-to-r from-transparent via-border to-transparent"
      />
    </div>
  </section>
);

export default BeliefSection;
