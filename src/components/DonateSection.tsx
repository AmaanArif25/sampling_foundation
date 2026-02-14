import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Heart, Mail, Phone } from "lucide-react";
import qrCode from "@/assets/qr-code.jpeg";

const DonateSection = () => (
  <section id="donate" className="section-padding bg-secondary/20">
    <div className="max-w-5xl mx-auto text-center">
      <AnimatedSection>
        <motion.div
          className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-secondary/40 mb-6"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart className="w-7 h-7 text-primary" />
        </motion.div>

        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Support Our Noble Cause
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-10">
          Your generosity helps us empower communities, educate children, and build
          a sustainable future for all. Every contribution makes a difference.
        </p>

        {/* QR Code */}
        <motion.div
          initial={{ rotateY: 90, opacity: 0 }}
          whileInView={{ rotateY: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mb-10 w-48 h-48 sm:w-56 sm:h-56 relative"
        >
          <motion.div
            className="absolute -inset-2 rounded-2xl border-2 border-primary/40"
            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <img
            src={qrCode}
            alt="Scan QR code to donate to SAPLING Foundation"
            className="w-full h-full rounded-xl object-cover shadow-lg"
          />
        </motion.div>
        <p className="text-sm text-muted-foreground mb-10">Scan QR code to donate instantly</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#donate"
            className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide hover:brightness-110 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            Donate Now
          </a>
          <a
            href="#donate"
            className="px-8 py-3.5 rounded-xl border-2 border-primary text-primary font-semibold text-sm tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Become a Volunteer
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            <span>contact@saplingfoundation.org</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            <span>+91 98765 43210</span>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default DonateSection;
