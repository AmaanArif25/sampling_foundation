import { motion } from "framer-motion";
import saplingLogo from "@/assets/sapling-logo.jpeg";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="max-w-5xl mx-auto px-4 md:px-8 pt-16 pb-8">

      {/* Top grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-14">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <img
              src={saplingLogo}
              alt="SAPLING Logo"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-background/20"
            />
            <span className="text-base font-bold tracking-tight text-background">SAPLING</span>
          </div>
          <p className="text-xs text-background/40 leading-relaxed max-w-[200px]">
            Sustainable Action for Poverty, Learning, Inclusion, Nature, and Growth.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-6 text-background/30">
            Quick Links
          </p>
          <ul className="space-y-3">
            {["Mission", "Our Belief", "Focus Areas", "Impact", "Our Method", "Gallery"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                  className="text-xs text-background/50 hover:text-secondary transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-3 h-px bg-background/20 group-hover:w-5 group-hover:bg-secondary transition-all duration-300" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact — redesigned, no icons */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-6 text-background/30">
            Contact
          </p>
          <div className="flex flex-col gap-5">

            {/* Email */}
            <motion.a
              href="mailto:contact@saplingfoundation.org"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-widest text-background/25 font-semibold group-hover:text-secondary transition-colors duration-300">
                Email us
              </span>
              <span className="text-xs text-background/60 group-hover:text-background transition-colors duration-300 break-all">
                contact@saplingfoundation.org
              </span>
              <span className="block h-px w-0 group-hover:w-full bg-secondary transition-all duration-500 ease-out" />
            </motion.a>

            {/* Phone */}
            <motion.a
              href="tel:+919876543210"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-widest text-background/25 font-semibold group-hover:text-secondary transition-colors duration-300">
                Call us
              </span>
              <span className="text-xs text-background/60 group-hover:text-background transition-colors duration-300">
                +91 98765 43210
              </span>
              <span className="block h-px w-0 group-hover:w-full bg-secondary transition-all duration-500 ease-out" />
            </motion.a>

          </div>
        </div>

      </div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-px bg-background/10 origin-left mb-6"
      />

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-background/25">
        <p>© 2026 SAPLING Foundation. All rights reserved.</p>
        <p>Made with care for a better world</p>
      </div>

    </div>
  </footer>
);

export default Footer;
