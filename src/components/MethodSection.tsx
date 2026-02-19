import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const methods = [
  {
    step: "I",
    title: "Community-Driven Approach",
    desc: "We place communities at the heart of every initiative, ensuring programs are shaped by the people they serve.",
  },
  {
    step: "II",
    title: "Grassroots Programs",
    desc: "Our ground-level interventions address real needs through locally relevant, scalable solutions.",
  },
  {
    step: "III",
    title: "Collaborations & Partnerships",
    desc: "Strategic partnerships with organizations, governments, and local leaders amplify our reach and effectiveness.",
  },
  {
    step: "IV",
    title: "Core Values",
    desc: "Integrity, Compassion, Transparency, and Inclusivity guide every decision and action we take.",
  },
];

const MethodSection = () => (
  <section id="method" className="section-padding bg-muted/50">
    <div className="max-w-5xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
          Our Method
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          How We Create Change
        </h2>
        <div className="w-12 h-0.5 bg-secondary mx-auto" />
      </AnimatedSection>

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="flex flex-col gap-0">
          {methods.map((m, i) => (
            <AnimatedSection key={m.title} delay={i * 0.12}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative flex gap-8 md:gap-12 items-start py-8 border-b border-border last:border-0"
              >
                {/* Roman numeral */}
                <div className="flex-shrink-0 relative">
                  <div className="w-12 h-12 rounded-full border-2 border-border bg-background flex items-center justify-center group-hover:border-primary transition-colors duration-300 z-10 relative">
                    <span className="text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300 font-mono">
                      {m.step}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2 pb-2">
                  <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {m.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                    {m.desc}
                  </p>
                </div>

                {/* Decorative arrow */}
                <div className="hidden md:flex items-center self-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-secondary">
                    <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default MethodSection;
