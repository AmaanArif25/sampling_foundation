import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  BookOpen,
  HeartPulse,
  Apple,
  HandHelping,
  Leaf,
  Users,
  Wrench,
  Megaphone,
} from "lucide-react";

const areas = [
  { icon: BookOpen, title: "Education", desc: "Empowering minds through accessible and quality education for all." },
  { icon: HeartPulse, title: "Healthcare", desc: "Ensuring communities have access to essential health services." },
  { icon: Apple, title: "Nutrition", desc: "Fighting hunger with sustainable nutrition programs." },
  { icon: HandHelping, title: "Poverty Alleviation", desc: "Creating pathways out of poverty through opportunity." },
  { icon: Leaf, title: "Environmental Sustainability", desc: "Protecting and nurturing our natural environment." },
  { icon: Users, title: "Women & Child Development", desc: "Empowering women and children for a brighter future." },
  { icon: Wrench, title: "Skill Development", desc: "Building skills that open doors to livelihoods." },
  { icon: Megaphone, title: "Social Awareness", desc: "Amplifying voices and spreading awareness for change." },
];

const CommitmentSection = () => (
  <section id="focus" className="section-padding bg-background">
    <div className="max-w-6xl mx-auto">
      <AnimatedSection className="text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
          Our Commitment
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Focus Areas
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          We work across eight interconnected areas to create lasting, holistic impact.
        </p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {areas.map((area, i) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -6 }}
            className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 card-shadow hover:card-shadow-hover transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-light-yellow flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors duration-300">
              <area.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-2">{area.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{area.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CommitmentSection;
