import saplingLogo from "@/assets/sapling-logo.jpeg";

const Footer = () => (
  <footer className="bg-deep-blue text-primary-foreground">
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-14">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={saplingLogo} alt="SAPLING Logo" className="w-8 h-8 rounded-full object-cover" />
            <span className="text-lg font-bold tracking-tight">SAPLING</span>
          </div>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Sustainable Action for Poverty, Learning, Inclusion, Nature, and Growth.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/80">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {["Mission", "Our Belief", "Focus Areas", "Impact", "Our Method"].map(
              (link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                    className="text-sm text-primary-foreground/50 hover:text-secondary transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/80">
            Contact
          </h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/50">
            <li>contact@saplingfoundation.org</li>
            <li>+91 98765 43210</li>
          </ul>
        </div>

        {/* Follow */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/80">
            Follow Us
          </h4>
          <div className="flex gap-3">
            {["Twitter", "LinkedIn", "Instagram"].map((s) => (
              <a
                key={s}
                href="#"
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-primary-foreground/10 text-primary-foreground/60 hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/40">
        <p>© 2026 SAPLING Foundation. All rights reserved.</p>
        <p>Made with ❤️ for a better world</p>
      </div>
    </div>
  </footer>
);

export default Footer;
