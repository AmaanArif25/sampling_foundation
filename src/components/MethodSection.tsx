import AnimatedSection from "./AnimatedSection";
import { Users, Sprout, Handshake, Shield } from "lucide-react";

const methods = [
  {
    icon: Users,
    title: "Community-Driven Approach",
    desc: "We place communities at the heart of every initiative, ensuring programs are shaped by the people they serve.",
  },
  {
    icon: Sprout,
    title: "Grassroots Programs",
    desc: "Our ground-level interventions address real needs through locally relevant, scalable solutions.",
  },
  {
    icon: Handshake,
    title: "Collaborations & Partnerships",
    desc: "Strategic partnerships with organizations, governments, and local leaders amplify our reach and effectiveness.",
  },
  {
    icon: Shield,
    title: "Core Values",
    desc: "Integrity, Compassion, Transparency, and Inclusivity guide every decision and action we take.",
  },
];

const MethodSection = () => (
  <section id="method" className="section-padding bg-muted/50">
    <div className="max-w-5xl mx-auto">
      <AnimatedSection className="text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
          Our Method
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          How We Create Change
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          A structured, value-driven framework for sustainable community transformation.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-6">
        {methods.map((m, i) => (
          <AnimatedSection key={m.title} delay={i * 0.1}>
            <div className="flex gap-5 p-6 rounded-2xl bg-card card-shadow hover:card-shadow-hover transition-all duration-300 h-full">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-light-yellow flex items-center justify-center">
                <m.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default MethodSection;
