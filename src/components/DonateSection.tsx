import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import qrCode from "@/assets/qr-code.jpeg";

const DonateSection = () => (
  <section id="donate" className="section-padding bg-background">
    <div className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Text content */}
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
            Support Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
            Your giving plants{" "}
            <span className="text-gradient-primary">seeds of change</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
            Your generosity helps us empower communities, educate children, and
            build a sustainable future for all. Every contribution large or
            small makes a lasting difference.
          </p>

          <div className="flex flex-col gap-3 mb-10">
            <a
              href="#donate"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide hover:brightness-110 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 w-full sm:w-auto"
            >
              Donate Now
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#donate"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-semibold text-sm tracking-wide hover:border-primary hover:text-primary transition-all duration-300 w-full sm:w-auto"
            >
              Become a Volunteer
            </a>
          </div>

          <div className="flex flex-col gap-5">
            {/* Email */}
            <motion.a
              href="mailto:contact@saplingfoundation.org"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-semibold group-hover:text-primary transition-colors duration-300">
                Email us
              </span>
              <span className="text-xs text-muted-foreground/80 group-hover:text-foreground transition-colors duration-300 break-all">
                contact@saplingfoundation.org
              </span>
              <span className="block h-px w-0 group-hover:w-full bg-primary transition-all duration-500 ease-out" />
            </motion.a>

            {/* Phone */}
            <motion.a
              href="tel:+919876543210"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-semibold group-hover:text-primary transition-colors duration-300">
                Call us
              </span>
              <span className="text-xs text-muted-foreground/80 group-hover:text-foreground transition-colors duration-300">
                +91 98765 43210
              </span>
              <span className="block h-px w-0 group-hover:w-full bg-primary transition-all duration-500 ease-out" />
            </motion.a>
          </div>
        </AnimatedSection>

        {/* Right: QR Code panel */}
        <AnimatedSection delay={0.2}>
          <div className="relative">
            {/* Background shape */}
            <div className="absolute -inset-6 rounded-3xl bg-muted/60" />
            <div className="relative p-8 flex flex-col items-center gap-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Scan to Donate Instantly
              </p>

              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative"
              >
                {/* Corner brackets */}
                <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
                <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
                <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
                <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />

                <img
                  src={qrCode}
                  alt="Scan QR code to donate to SAPLING Foundation"
                  className="w-52 h-52 sm:w-60 sm:h-60 rounded-xl object-cover"
                />
              </motion.div>

              <div className="text-center">
                <p className="text-sm font-semibold text-foreground">
                  SAPLING Foundation
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  100% transparent · Registered NGO
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default DonateSection;
