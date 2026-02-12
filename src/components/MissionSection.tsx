import AnimatedSection from "./AnimatedSection";
import { TreePine, CalendarDays, User } from "lucide-react";

const MissionSection = () => (
  <section id="mission" className="section-padding bg-background">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Our Mission
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
            Nurturing Change,{" "}
            <span className="text-gradient-primary">One Step at a Time</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            SAPLING Foundation is dedicated to creating sustainable social impact
            through a holistic approach to community development. We believe that
            lasting change comes from empowering individuals and communities at
            the grassroots level, addressing the interconnected challenges of
            poverty, education, health, and environmental sustainability.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-light-yellow flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Founded by</p>
                <p className="text-sm text-muted-foreground">Pawankumar Rai</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-light-yellow flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Registered Organization</p>
                <p className="text-sm text-muted-foreground">Committed to transparency & integrity</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="relative flex items-center justify-center">
            <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-primary/15 to-secondary/30 flex items-center justify-center">
                <TreePine className="w-20 h-20 text-primary animate-float" />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-secondary/30 animate-bounce-slow" />
            <div className="absolute -bottom-2 -left-6 w-8 h-8 rounded-full bg-primary/20 animate-float" />
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default MissionSection;
