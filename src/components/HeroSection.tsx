import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import saplingLogo from "@/assets/sapling-logo.jpeg";

// Floating particle
const Particle = ({ x, y, size, delay, duration }: { x: string; y: string; size: number; delay: number; duration: number }) => (
  <motion.div
    className="absolute rounded-full bg-secondary/30 pointer-events-none"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ y: [0, -30, 0], opacity: [0.2, 0.7, 0.2] }}
    transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
  />
);

const particles = [
  { x: "12%", y: "20%", size: 6, delay: 0, duration: 5 },
  { x: "80%", y: "15%", size: 4, delay: 1, duration: 6 },
  { x: "65%", y: "70%", size: 8, delay: 2, duration: 7 },
  { x: "30%", y: "75%", size: 5, delay: 0.5, duration: 4.5 },
  { x: "88%", y: "55%", size: 3, delay: 1.5, duration: 5.5 },
  { x: "5%", y: "60%", size: 7, delay: 2.5, duration: 6.5 },
  { x: "50%", y: "10%", size: 4, delay: 3, duration: 5 },
];

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover scale-110"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/65 to-background" />
      </motion.div>

      {/* Floating particles */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* Ambient blur orbs */}
      <motion.div
        className="absolute top-1/4 left-[10%] w-64 h-64 rounded-full bg-secondary/10 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], x: [0, 15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-[12%] w-80 h-80 rounded-full bg-primary/8 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], x: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <motion.div
        style={{ y: textY, opacity: fadeOut }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-7 inline-flex items-center justify-center w-24 h-24 rounded-full overflow-hidden bg-background/20 backdrop-blur-sm ring-4 ring-background/30"
        >
          <img src={saplingLogo} alt="SAPLING Foundation Logo" className="w-full h-full object-cover" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-4"
        >
          SAPLING{" "}
          <span className="text-gradient-primary">Foundation</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-5 font-light leading-relaxed px-2"
        >
          Sustainable Action for Poverty, Learning, Inclusion, Nature, and Growth
        </motion.p>

        {/* Animated tagline */}
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg sm:text-xl md:text-2xl font-bold max-w-2xl mx-auto mb-10 sm:mb-12 px-2"
        >
          {"Donate. Inspire. Change Lives.".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.85 + i * 0.028 }}
              className={char === "." ? "text-secondary" : "text-primary"}
            >
              {char}
            </motion.span>
          ))}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#mission"
            whileHover={{ scale: 1.05, boxShadow: "0 12px 32px hsl(var(--primary) / 0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide transition-colors duration-300"
          >
            Learn More
          </motion.a>
          <motion.a
            href="#donate"
            whileHover={{ scale: 1.05, boxShadow: "0 12px 32px hsl(var(--secondary) / 0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm tracking-wide transition-colors duration-300"
          >
            Donate Now
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#mission"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{ opacity: fadeOut }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground z-10"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
