import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const areas = [
  {
    num: "01",
    title: "Education",
    desc: "Empowering minds through accessible and quality education for all.",
    accent: "from-primary/5 to-primary/10",
    bar: "bg-primary",
  },
  {
    num: "02",
    title: "Healthcare",
    desc: "Ensuring communities have access to essential health services.",
    accent: "from-secondary/10 to-secondary/20",
    bar: "bg-secondary",
  },
  {
    num: "03",
    title: "Nutrition",
    desc: "Fighting hunger with sustainable nutrition programs.",
    accent: "from-primary/5 to-primary/10",
    bar: "bg-primary",
  },
  {
    num: "04",
    title: "Poverty Alleviation",
    desc: "Creating pathways out of poverty through opportunity.",
    accent: "from-secondary/10 to-secondary/20",
    bar: "bg-secondary",
  },
  {
    num: "05",
    title: "Environmental Sustainability",
    desc: "Protecting and nurturing our natural environment.",
    accent: "from-primary/5 to-primary/10",
    bar: "bg-primary",
  },
  {
    num: "06",
    title: "Women & Child Development",
    desc: "Empowering women and children for a brighter future.",
    accent: "from-secondary/10 to-secondary/20",
    bar: "bg-secondary",
  },
  {
    num: "07",
    title: "Skill Development",
    desc: "Building skills that open doors to livelihoods.",
    accent: "from-primary/5 to-primary/10",
    bar: "bg-primary",
  },
  {
    num: "08",
    title: "Social Awareness",
    desc: "Amplifying voices and spreading awareness for change.",
    accent: "from-secondary/10 to-secondary/20",
    bar: "bg-secondary",
  },
];

const CommitmentSection = () => (
  <section id="focus" className="section-padding bg-background">
    <div className="max-w-6xl mx-auto">
      <AnimatedSection className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Our Commitment
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Eight Pillars of{" "}
              <span className="text-gradient-primary">Lasting Impact</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs md:text-right text-sm leading-relaxed">
            Interconnected areas working together to create holistic community transformation.
          </p>
        </div>
        {/* Decorative rule */}
        <div className="mt-8 h-px bg-gradient-to-r from-primary/30 via-secondary/40 to-transparent" />
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">
        {areas.map((area, i) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ backgroundColor: "hsl(var(--muted))" }}
            className="group relative p-7 bg-card transition-colors duration-300 cursor-default"
          >
            {/* Number */}
            <p className="text-xs font-mono text-muted-foreground/50 mb-5 tracking-widest">
              {area.num}
            </p>
            {/* Thin accent bar */}
            <div
              className={`h-0.5 w-8 ${area.bar} mb-5 group-hover:w-16 transition-all duration-500`}
            />
            <h3 className="text-sm font-bold text-foreground mb-2 leading-snug">
              {area.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {area.desc}
            </p>
            {/* Hover corner mark */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-transparent group-hover:bg-secondary transition-all duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CommitmentSection;
