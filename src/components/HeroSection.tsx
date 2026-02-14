import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import saplingLogo from "@/assets/sapling-logo.jpeg";

const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroBg}
        alt=""
        className="w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
    </div>

    {/* Floating decorative elements */}
    <motion.div
      className="absolute top-1/4 left-[10%] w-16 h-16 rounded-full bg-secondary/20 blur-xl"
      animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute bottom-1/3 right-[15%] w-24 h-24 rounded-full bg-primary/10 blur-2xl"
      animate={{ y: [0, 15, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    />

    <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full overflow-hidden bg-background/20 backdrop-blur-sm"
      >
        <img src={saplingLogo} alt="SAPLING Foundation Logo" className="w-full h-full object-cover" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-4"
      >
        SAPLING{" "}
        <span className="text-gradient-primary">Foundation</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 font-light leading-relaxed px-2"
      >
        Sustainable Action for Poverty, Learning, Inclusion, Nature, and Growth
      </motion.p>

      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="text-lg sm:text-xl md:text-2xl font-bold max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
      >
        {"Donate. Inspire. Change Lives.".split("").map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 + i * 0.03 }}
            className={char === "." ? "text-secondary" : "text-primary"}
          >
            {char}
          </motion.span>
        ))}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <a
          href="#mission"
          className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide hover:brightness-110 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
        >
          Learn More
        </a>
        <a
          href="#donate"
          className="px-8 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm tracking-wide hover:brightness-110 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/25"
        >
          Donate Now
        </a>
      </motion.div>
    </div>

    <motion.a
      href="#mission"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce-slow"
      aria-label="Scroll down"
    >
      <ChevronDown className="w-6 h-6" />
    </motion.a>
  </section>
);

export default HeroSection;
