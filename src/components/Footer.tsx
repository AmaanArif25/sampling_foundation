import saplingLogo from "@/assets/sapling-logo.jpeg";

const Footer = () => (
  <footer className="bg-deep-blue text-primary-foreground">
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-14 pb-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* About */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <img
              src={saplingLogo}
              alt="SAPLING Logo"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-foreground/20"
            />
            <span className="text-base font-bold tracking-tight">SAPLING</span>
          </div>
          <p className="text-xs text-primary-foreground/50 leading-relaxed max-w-[200px]">
            Sustainable Action for Poverty, Learning, Inclusion, Nature, and Growth.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-primary-foreground/40">
            Quick Links
          </p>
          <ul className="space-y-3">
            {["Mission", "Our Belief", "Focus Areas", "Impact", "Our Method", "Gallery"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                  className="text-xs text-primary-foreground/50 hover:text-secondary transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-3 h-px bg-primary-foreground/20 group-hover:w-5 group-hover:bg-secondary transition-all duration-300" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-primary-foreground/40">
            Contact
          </p>
          <ul className="space-y-3 text-xs text-primary-foreground/50">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
              contact@saplingfoundation.org
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
              +91 98765 43210
            </li>
          </ul>
        </div>

        {/* Follow */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-primary-foreground/40">
            Follow Us
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { label: "Twitter / X", symbol: "𝕏" },
              { label: "LinkedIn", symbol: "in" },
              { label: "Instagram", symbol: "◎" },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                className="flex items-center gap-3 text-xs text-primary-foreground/50 hover:text-secondary transition-colors duration-300 group"
              >
                <span className="w-7 h-7 rounded-lg border border-primary-foreground/10 flex items-center justify-center text-[10px] font-bold group-hover:border-secondary/40 transition-colors duration-300">
                  {s.symbol}
                </span>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-primary-foreground/30">
        <p>© 2026 SAPLING Foundation. All rights reserved.</p>
        <p>Made with care for a better world</p>
      </div>
    </div>
  </footer>
);

export default Footer;
