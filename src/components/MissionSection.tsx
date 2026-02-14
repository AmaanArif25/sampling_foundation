import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { CalendarDays, User } from "lucide-react";
import saplingLogo from "@/assets/sapling-logo.jpeg";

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
            {/* Outer spinning ring */}
            <motion.div
              className="absolute w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-dashed border-primary/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            {/* Inner pulsing glow */}
            <motion.div
              className="w-64 h-64 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-primary/15 to-secondary/30 flex items-center justify-center overflow-hidden shadow-lg"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.img
                  src={saplingLogo}
                  alt="SAPLING Foundation Logo"
                  className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 200 }}
                />
              </motion.div>
            </motion.div>
            {/* Orbiting dots */}
            <motion.div
              className="absolute w-72 h-72 md:w-80 md:h-80"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary shadow-md" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary/40" />
            </motion.div>
            <motion.div
              className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-secondary/30"
              animate={{ y: [0, -10, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-2 -left-6 w-8 h-8 rounded-full bg-primary/20"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default MissionSection;
